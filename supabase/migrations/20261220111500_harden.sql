-- Security advisor follow-up: the two helper functions are only for the privacy rules, so signed-out visitors can't call them.
revoke execute on function public.my_school(), public.is_school_admin_of(uuid) from public, anon;
grant execute on function public.my_school(), public.is_school_admin_of(uuid) to authenticated;
