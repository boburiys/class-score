-- New Supabase projects don't expose public tables to the API by default. Give signed-in users access;
-- the row level security policies from next_level_cloud still decide which rows each teacher can see.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.states, public.profiles, public.summaries to authenticated;
grant select on public.schools to authenticated;
