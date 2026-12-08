-- Ta bort konton: appens ägare (admin) ser alla tränarkonton i Utvecklare och kan ta bort ett konto.
-- När ett konto tas bort försvinner allt som hör till det: inloggningen, tränarens pass, matcher och inställningar
-- (coach_items), klubbmedlemskap, enheter, delade matcher den äger och klubbinlägg. Inbjudningar som kontot använt
-- behålls men pekar inte längre på kontot. Fel och feedback behålls utan koppling till e-post.
-- Skydd: bara admin, aldrig det egna kontot och aldrig ett annat admin-konto.

-- 1) admin_users(): alla konton med klubbar, roll och senaste inloggning
create or replace function public.admin_users() returns jsonb
language sql stable security definer set search_path = public, auth as $$
  select case when not is_admin() then '[]'::jsonb else coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', u.id,
      'email', u.email,
      'name', u.raw_user_meta_data->>'name',
      'created_at', u.created_at,
      'last_sign_in_at', u.last_sign_in_at,
      'admin', exists (select 1 from app_admins a where a.user_id = u.id),
      'items', (select count(*) from coach_items ci where ci.user_id = u.id),
      'clubs', coalesce((select jsonb_agg(jsonb_build_object('name', c.name, 'role', m.role, 'kind', c.kind) order by c.name)
                         from club_members m join clubs c on c.id = m.club_id where m.user_id = u.id), '[]'::jsonb)
    ) order by u.created_at desc)
    from auth.users u), '[]'::jsonb) end
$$;
revoke all on function public.admin_users() from public, anon;
grant execute on function public.admin_users() to authenticated;

-- 2) admin_delete_user(uid): tar bort kontot och allt som hör till det
create or replace function public.admin_delete_user(uid uuid) returns jsonb
language plpgsql security definer set search_path = public, auth as $$
declare em text;
begin
  if not is_admin() then raise exception 'Bara admin kan ta bort konton'; end if;
  if uid = auth.uid() then raise exception 'Du kan inte ta bort ditt eget konto här'; end if;
  if exists (select 1 from app_admins where user_id = uid) then raise exception 'Kontot är admin och kan inte tas bort här'; end if;
  select email into em from auth.users where id = uid;
  if em is null then raise exception 'Kontot finns inte'; end if;
  delete from auth.users where id = uid;   -- resten följer med (on delete cascade / set null)
  return jsonb_build_object('ok', true, 'email', em);
end $$;
revoke all on function public.admin_delete_user(uuid) from public, anon;
grant execute on function public.admin_delete_user(uuid) to authenticated;
