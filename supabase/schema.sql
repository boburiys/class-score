-- Next Level cloud: run once in Supabase → SQL Editor → New query → Run.
-- Privacy model:
--   states     = each teacher's own app data (groups, students, scores, plans, documents). ONLY the owner can read or write it.
--   profiles   = the teacher card (name, avatar, levels, number of groups). Visible to teachers in the SAME school.
--   summaries  = progress numbers. Visible to the owner and the school's admin only.
--   schools    = joined with a code. The creator is the admin.

create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  admin uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  school_id uuid references public.schools(id) on delete set null,
  name text not null default '',
  av int,
  color text,
  levels text[] not null default '{}',
  groups int not null default 0,
  last_active timestamptz not null default now()
);

create table if not exists public.states (
  user_id uuid not null references auth.users(id) on delete cascade,
  key text not null,
  data text not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

create table if not exists public.summaries (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

alter table public.schools enable row level security;
alter table public.profiles enable row level security;
alter table public.states enable row level security;
alter table public.summaries enable row level security;

-- helpers (security definer so policies don't recurse into profiles)
create or replace function public.my_school() returns uuid language sql stable security definer set search_path = public as $$
  select school_id from public.profiles where id = auth.uid() $$;
create or replace function public.is_school_admin_of(u uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p join public.schools s on s.id = p.school_id where p.id = u and s.admin = auth.uid()) $$;

-- states: owner only
drop policy if exists st_own on public.states;
create policy st_own on public.states for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- profiles: read own + same school; write own (school_id only changes through join_school / create_school / leave_school)
drop policy if exists pr_read on public.profiles;
create policy pr_read on public.profiles for select to authenticated using (id = auth.uid() or (school_id is not null and school_id = public.my_school()));
drop policy if exists pr_ins on public.profiles;
create policy pr_ins on public.profiles for insert to authenticated with check (id = auth.uid() and school_id is null);
drop policy if exists pr_upd on public.profiles;
create policy pr_upd on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid() and school_id is not distinct from public.my_school());

-- summaries: owner writes; owner + school admin read
drop policy if exists su_read on public.summaries;
create policy su_read on public.summaries for select to authenticated using (user_id = auth.uid() or public.is_school_admin_of(user_id));
drop policy if exists su_write on public.summaries;
create policy su_write on public.summaries for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- schools: members can read their school (code included, so they can invite colleagues)
drop policy if exists sc_read on public.schools;
create policy sc_read on public.schools for select to authenticated using (id = public.my_school());

-- school actions
create or replace function public.create_school(school_name text) returns text language plpgsql security definer set search_path = public as $$
declare c text; sid uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  loop
    c := 'NL-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 5));
    exit when not exists (select 1 from schools where code = c);
  end loop;
  insert into schools (code, name, admin) values (c, coalesce(nullif(trim(school_name), ''), 'Our school'), auth.uid()) returning id into sid;
  insert into profiles (id, school_id) values (auth.uid(), sid) on conflict (id) do update set school_id = sid;
  return c;
end $$;

create or replace function public.join_school(school_code text) returns text language plpgsql security definer set search_path = public as $$
declare sid uuid; nm text;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select id, name into sid, nm from schools where code = upper(trim(school_code));
  if sid is null then raise exception 'No school with that code'; end if;
  insert into profiles (id, school_id) values (auth.uid(), sid) on conflict (id) do update set school_id = sid;
  return nm;
end $$;

create or replace function public.leave_school() returns void language sql security definer set search_path = public as $$
  update profiles set school_id = null where id = auth.uid() $$;

revoke all on function public.create_school(text), public.join_school(text), public.leave_school() from public, anon;
grant execute on function public.create_school(text), public.join_school(text), public.leave_school() to authenticated;
