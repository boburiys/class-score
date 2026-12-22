-- Teachers in the same school can read each other's progress summaries (counts and averages only, no student names).
create or replace function public.shares_school_with(u uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = u and p.school_id is not null and p.school_id = public.my_school()) $$;
revoke execute on function public.shares_school_with(uuid) from public, anon;
grant execute on function public.shares_school_with(uuid) to authenticated;

drop policy if exists su_read on public.summaries;
create policy su_read on public.summaries for select to authenticated
  using (user_id = auth.uid() or public.shares_school_with(user_id));
