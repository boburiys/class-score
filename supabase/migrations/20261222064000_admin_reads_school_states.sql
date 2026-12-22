-- Guest view: the school admin can READ (never write) the saved app data of teachers in their school.
-- Writes stay owner-only through st_own.
drop policy if exists st_admin_read on public.states;
create policy st_admin_read on public.states for select to authenticated
  using (public.is_school_admin_of(user_id));
