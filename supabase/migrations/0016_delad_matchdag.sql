-- Delad matchdag: en ledare loggar matchen, övriga ledare i samma lag följer den utan att logga dubbelt.
-- En rad per delad match. Bara ledare i samma klubb som är kopplade till laget (eller klubbens ansvariga/admin) ser raden.
-- All skrivning går via funktionerna nedan: den som är "redigerare" skriver, övriga läser.
-- Redigeraren släpps automatiskt om den inte hörts av på 2 minuter, och en kollega kan ta över (appen frågar först).

create table if not exists public.shared_matches (
  club_id      uuid not null references public.clubs(id) on delete cascade,
  match_id     text not null check (char_length(match_id) between 1 and 200),
  team_id      text not null check (char_length(team_id) between 1 and 120),
  owner        uuid not null default auth.uid() references auth.users(id) on delete cascade,
  data         jsonb not null default '{}'::jsonb,
  editor       uuid references auth.users(id) on delete set null,
  editor_email text,
  editor_seen  timestamptz,
  updated_at   timestamptz not null default now(),
  primary key (club_id, match_id),
  constraint shared_matches_size check (pg_column_size(data) < 400000)
);
create index if not exists shared_matches_team on public.shared_matches (club_id, team_id, updated_at desc);

-- Ser jag det här laget? Ansvariga och admin ser alla lag. En tränare utan valda lag ser klubbens alla lag (som i appen).
create or replace function public.can_see_team(cid uuid, tid text) returns boolean
language sql stable security definer set search_path = public as $$
  select is_admin() or exists (
    select 1 from club_members m where m.club_id = cid and m.user_id = auth.uid()
      and (m.role = 'owner' or coalesce(array_length(m.teams, 1), 0) = 0 or tid = any (m.teams)))
$$;

alter table public.shared_matches enable row level security;
drop policy if exists "lagets ledare läser" on public.shared_matches;
create policy "lagets ledare läser" on public.shared_matches for select to authenticated using (can_see_team(club_id, team_id));
revoke all on public.shared_matches from anon;
revoke insert, update, delete on public.shared_matches from authenticated;
grant select on public.shared_matches to authenticated;

create or replace function public.shared_match_json(s shared_matches) returns jsonb language sql stable as $$
  select jsonb_build_object('club_id', s.club_id, 'match_id', s.match_id, 'team_id', s.team_id, 'owner', s.owner,
    'data', s.data, 'editor', s.editor, 'editor_email', s.editor_email, 'updated_at', s.updated_at,
    'editor_active', s.editor is not null and s.editor_seen > now() - interval '2 minutes',
    'mine', s.editor = auth.uid(), 'owned', s.owner = auth.uid())
$$;

-- Dela en match med lagets ledare (ägaren). Delar man igen uppdateras innehållet om man är ägare eller redigerare.
create or replace function public.share_match(cid uuid, mid text, tid text, d jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare s shared_matches;
begin
  if auth.uid() is null or not can_see_team(cid, tid) then raise exception 'Du är inte ledare i det här laget'; end if;
  insert into shared_matches (club_id, match_id, team_id, owner, data) values (cid, mid, tid, auth.uid(), coalesce(d, '{}'::jsonb))
  on conflict (club_id, match_id) do update set data = excluded.data, updated_at = now()
    where shared_matches.owner = auth.uid() or shared_matches.editor = auth.uid()
  returning * into s;
  if s is null then select * into s from shared_matches where club_id = cid and match_id = mid; end if;
  return shared_match_json(s);
end $$;

-- Bli redigerare. Utan force lyckas det bara om ingen annan är aktiv (hörts av senaste 2 minuterna).
create or replace function public.claim_match(cid uuid, mid text, force boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare s shared_matches;
begin
  select * into s from shared_matches where club_id = cid and match_id = mid for update;
  if s is null or not can_see_team(cid, s.team_id) then raise exception 'Matchen finns inte eller är inte delad med dig'; end if;
  if force or s.editor is null or s.editor = auth.uid() or s.editor_seen is null or s.editor_seen < now() - interval '2 minutes' then
    update shared_matches set editor = auth.uid(), editor_email = auth.jwt() ->> 'email', editor_seen = now()
      where club_id = cid and match_id = mid returning * into s;
  end if;
  return shared_match_json(s);
end $$;

-- Redigeraren skriver läget. Returnerar false om någon annan har tagit över.
create or replace function public.push_match(cid uuid, mid text, d jsonb) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  update shared_matches set data = coalesce(d, data), editor_seen = now(), updated_at = case when d is null then updated_at else now() end
    where club_id = cid and match_id = mid and editor = auth.uid();
  return found;
end $$;

create or replace function public.release_match(cid uuid, mid text) returns void
language sql security definer set search_path = public as $$
  update shared_matches set editor = null, editor_seen = null where club_id = cid and match_id = mid and editor = auth.uid()
$$;

-- Ägaren slutar dela
create or replace function public.unshare_match(cid uuid, mid text) returns void
language sql security definer set search_path = public as $$
  delete from shared_matches where club_id = cid and match_id = mid and owner = auth.uid()
$$;

-- Delade matcher jag ser (utan matchdata, den hämtas per match)
create or replace function public.my_shared_matches() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('club_id', s.club_id, 'match_id', s.match_id, 'team_id', s.team_id,
      'opp', s.data ->> 'oppName', 'date', s.data ->> 'date', 'owned', s.owner = auth.uid(),
      'editor_email', case when s.editor_seen > now() - interval '2 minutes' then s.editor_email end, 'updated_at', s.updated_at)
    order by s.data ->> 'date' desc), '[]'::jsonb)
  from shared_matches s
  where s.updated_at > now() - interval '60 days' and can_see_team(s.club_id, s.team_id)
$$;

create or replace function public.get_shared_match(cid uuid, mid text) returns jsonb
language sql stable security definer set search_path = public as $$
  select shared_match_json(s) from shared_matches s where s.club_id = cid and s.match_id = mid and can_see_team(s.club_id, s.team_id)
$$;

revoke all on function public.can_see_team(uuid, text), public.shared_match_json(shared_matches), public.share_match(uuid, text, text, jsonb),
  public.claim_match(uuid, text, boolean), public.push_match(uuid, text, jsonb), public.release_match(uuid, text),
  public.unshare_match(uuid, text), public.my_shared_matches(), public.get_shared_match(uuid, text) from public, anon;
grant execute on function public.share_match(uuid, text, text, jsonb), public.claim_match(uuid, text, boolean), public.push_match(uuid, text, jsonb),
  public.release_match(uuid, text), public.unshare_match(uuid, text), public.my_shared_matches(), public.get_shared_match(uuid, text) to authenticated;
grant execute on function public.can_see_team(uuid, text) to authenticated;
