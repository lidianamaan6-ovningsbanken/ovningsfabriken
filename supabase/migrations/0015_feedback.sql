-- Feedback från tränarna: meddelande, valfri skärmbild och var i appen det gällde.
-- Tränarna skickar via send_feedback(). Bara admin läser (Utvecklare → Feedback).
create table if not exists public.feedback (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  user_id uuid default auth.uid(),
  kind text not null default 'fel',          -- fel | forslag | annat
  message text not null,
  image text,                                -- skärmbild som data-URL (jpeg/png, nedskalad i appen)
  view text,                                 -- vy och adress i appen
  team text,
  app_version text,
  device text,
  status text not null default 'ny',         -- ny | pagar | klar
  admin_note text
);
alter table public.feedback enable row level security;
revoke all on public.feedback from anon, authenticated;

create or replace function public.send_feedback(msg text, knd text default 'fel', img text default null, vw text default null,
  tm text default null, ver text default null, dev text default null) returns bigint
language plpgsql security definer set search_path = public as $$
declare nid bigint;
begin
  if coalesce(btrim(msg), '') = '' and img is null then raise exception 'Skriv ett meddelande eller bifoga en bild'; end if;
  if img is not null and (length(img) > 2500000 or img !~ '^data:image/(jpeg|png|webp);base64,') then raise exception 'Bilden är för stor eller i fel format'; end if;
  -- högst 20 meddelanden per tränare och dygn
  if auth.uid() is not null and (select count(*) from feedback where user_id = auth.uid() and at > now() - interval '1 day') >= 20 then
    raise exception 'Du har skickat många meddelanden idag – försök igen i morgon';
  end if;
  insert into feedback (kind, message, image, view, team, app_version, device)
  values (case when knd in ('fel', 'forslag', 'annat') then knd else 'annat' end, left(coalesce(msg, ''), 4000), img,
          left(vw, 200), left(tm, 80), left(ver, 40), left(dev, 200))
  returning id into nid;
  return nid;
end $$;
revoke all on function public.send_feedback(text, text, text, text, text, text, text) from public;
grant execute on function public.send_feedback(text, text, text, text, text, text, text) to anon, authenticated;

-- Admin: lista (utan bilderna, de hämtas en i taget)
create or replace function public.admin_feedback(n_days int default 90) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'Bara admin'; end if;
  return jsonb_build_object(
    'nya', (select count(*) from feedback where status = 'ny'),
    'rows', coalesce((select jsonb_agg(r order by r.at desc) from (
      select f.id, f.at, f.kind, f.message, f.view, f.team, f.app_version, f.device, f.status, f.admin_note,
             (f.image is not null) as has_image, u.email
      from feedback f left join auth.users u on u.id = f.user_id
      where f.at > now() - make_interval(days => greatest(1, least(n_days, 365)))
      order by f.at desc limit 200) r), '[]'::jsonb));
end $$;
revoke all on function public.admin_feedback(int) from public, anon;
grant execute on function public.admin_feedback(int) to authenticated;

create or replace function public.admin_feedback_image(fid bigint) returns text
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'Bara admin'; end if;
  return (select image from feedback where id = fid);
end $$;
revoke all on function public.admin_feedback_image(bigint) from public, anon;
grant execute on function public.admin_feedback_image(bigint) to authenticated;

create or replace function public.admin_feedback_status(fid bigint, st text, note text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'Bara admin'; end if;
  if st not in ('ny', 'pagar', 'klar') then raise exception 'Okänd status'; end if;
  update feedback set status = st, admin_note = coalesce(note, admin_note) where id = fid;
end $$;
revoke all on function public.admin_feedback_status(bigint, text, text) from public, anon;
grant execute on function public.admin_feedback_status(bigint, text, text) to authenticated;
