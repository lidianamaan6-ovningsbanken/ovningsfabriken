-- Drift: felbevakning och säkerhetskopior (bara admin)
--
-- 1) admin_errors(n_days)    – tränarnas fel de senaste dagarna, grupperade per felmeddelande
-- 2) admin_clean_errors()     – tar bort fel äldre än 90 dagar
-- 3) admin_backup()           – hela databasen (utom gamla importtabellen) som JSON att ladda ner
-- 4) backup_snapshots         – automatisk kopia varje natt kl. 03.17, de 14 senaste sparas
--    admin_backup_status()    – när senaste kopiorna togs
--
-- Gratisplanen i Supabase har inga nedladdningsbara säkerhetskopior. De dagliga kopiorna här skyddar mot
-- misstag (något raderas eller skrivs över). Ladda också ner en kopia under Utvecklare då och då och spara
-- den utanför Supabase – det skyddar även om projektet skulle försvinna.

-- ---------- Felbevakning ----------
create or replace function public.admin_errors(n_days int default 7) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare since timestamptz := now() - make_interval(days => greatest(1, least(n_days, 90)));
begin
  if not is_admin() then raise exception 'Bara admin'; end if;
  return jsonb_build_object(
    'days', n_days,
    'total', (select count(*) from client_errors where at > since),
    'users', (select count(distinct user_id) from client_errors where at > since),
    'today', (select count(*) from client_errors where at > now() - interval '1 day'),
    'groups', coalesce((select jsonb_agg(g) from (
      select jsonb_build_object('message', message, 'source', min(source), 'n', count(*), 'users', count(distinct user_id),
        'first', min(at), 'last', max(at),
        'versions', (array_agg(distinct app_version) filter (where app_version is not null)),
        'views', (array_agg(distinct view) filter (where view is not null)),
        'device', min(device)) g
      from client_errors where at > since group by message order by max(at) desc limit 50) s), '[]'::jsonb));
end $$;
revoke all on function public.admin_errors(int) from public, anon;
grant execute on function public.admin_errors(int) to authenticated;

create or replace function public.admin_clean_errors() returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not is_admin() then raise exception 'Bara admin'; end if;
  delete from client_errors where at < now() - interval '90 days';
  get diagnostics n = row_count; return n;
end $$;
revoke all on function public.admin_clean_errors() from public, anon;
grant execute on function public.admin_clean_errors() to authenticated;

-- ---------- Säkerhetskopior ----------
create table if not exists public.backup_snapshots (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  kind text not null default 'natt',          -- 'natt' (automatisk) eller 'nedladdning'
  bytes int,
  data jsonb                                   -- null för nedladdningar (de sparas bara hos admin)
);
alter table public.backup_snapshots enable row level security;
revoke all on public.backup_snapshots from anon, authenticated;

-- Själva kopian: alla tabeller i public utom importtabellen och kopiorna själva, plus kontonas id och e-post.
create or replace function public.backup_data() returns jsonb
language plpgsql security definer set search_path = public as $$
declare t text; rows jsonb; tabs jsonb := '{}'::jsonb;
begin
  for t in select table_name from information_schema.tables
           where table_schema = 'public' and table_type = 'BASE TABLE' and table_name not in ('import_old_app', 'backup_snapshots')
           order by table_name loop
    execute format('select coalesce(jsonb_agg(x), ''[]''::jsonb) from public.%I x', t) into rows;
    tabs := tabs || jsonb_build_object(t, rows);
  end loop;
  return jsonb_build_object('made_at', now(), 'project', 'ovningsfabriken', 'format', 1, 'tables', tabs,
    'auth_users', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'email', email, 'created_at', created_at)), '[]'::jsonb) from auth.users));
end $$;
revoke all on function public.backup_data() from public, anon, authenticated;

create or replace function public.admin_backup() returns jsonb
language plpgsql security definer set search_path = public as $$
declare d jsonb;
begin
  if not is_admin() then raise exception 'Bara admin'; end if;
  d := backup_data();
  insert into backup_snapshots (kind, bytes) values ('nedladdning', length(d::text));
  return d;
end $$;
revoke all on function public.admin_backup() from public, anon;
grant execute on function public.admin_backup() to authenticated;

create or replace function public.nightly_backup() returns void
language plpgsql security definer set search_path = public as $$
declare d jsonb;
begin
  d := backup_data();
  insert into backup_snapshots (kind, bytes, data) values ('natt', length(d::text), d);
  delete from backup_snapshots where kind = 'natt' and id not in (select id from backup_snapshots where kind = 'natt' order by at desc limit 14);
  delete from backup_snapshots where kind = 'nedladdning' and at < now() - interval '1 year';
end $$;
revoke all on function public.nightly_backup() from public, anon, authenticated;

create or replace function public.admin_backup_status() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'Bara admin'; end if;
  return jsonb_build_object(
    'last_night', (select max(at) from backup_snapshots where kind = 'natt'),
    'nights', (select count(*) from backup_snapshots where kind = 'natt'),
    'last_download', (select max(at) from backup_snapshots where kind = 'nedladdning'),
    'size', (select bytes from backup_snapshots where kind = 'natt' order by at desc limit 1));
end $$;
revoke all on function public.admin_backup_status() from public, anon;
grant execute on function public.admin_backup_status() to authenticated;

-- Återställ en nattkopia till JSON (för att ladda ner en äldre kopia) – bara admin
create or replace function public.admin_backup_snapshot(snap_at timestamptz) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'Bara admin'; end if;
  return (select data from backup_snapshots where kind = 'natt' and at <= snap_at order by at desc limit 1);
end $$;
revoke all on function public.admin_backup_snapshot(timestamptz) from public, anon;
grant execute on function public.admin_backup_snapshot(timestamptz) to authenticated;

-- Schemaläggning (pg_cron): varje natt 03.17 och rensning av gamla fel varje söndag
create extension if not exists pg_cron;
select cron.unschedule(jobid) from cron.job where jobname in ('of-nattkopia', 'of-rensa-fel');
select cron.schedule('of-nattkopia', '17 3 * * *', 'select public.nightly_backup()');
select cron.schedule('of-rensa-fel', '41 4 * * 0', $$delete from public.client_errors where at < now() - interval '90 days'$$);
