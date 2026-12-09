-- ============================================================================
-- UNLOST (BeUnlost) — Supabase Database Schema & Row Level Security (RLS)
-- Run this script once in your Supabase Dashboard -> SQL Editor.
-- Every table enforces auth.uid() = user_id so students can only access
-- and manage their own private career records.
-- ============================================================================

-- 1. Student Profiles (optional onboarding details + account full name)
create table if not exists public.student_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  profile_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Saved Items & Progress Workspace (careers, colleges, scholarships, exams, roadmaps, goals)
create table if not exists public.student_saved_items (
  user_id uuid primary key references auth.users (id) on delete cascade,
  bookmarks jsonb not null default '{"careers":[],"roadmaps":[],"colleges":[],"exams":[],"skills":[],"scholarships":[]}'::jsonb,
  scholarship_statuses jsonb not null default '{}'::jsonb,
  completed_milestones jsonb not null default '[]'::jsonb,
  completed_skills jsonb not null default '[]'::jsonb,
  weekly_goals jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Saved Career Assessments & Generated Reports
create table if not exists public.student_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  report_type text not null default 'career-dna',
  title text not null,
  summary text not null default '',
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_student_reports_user_created
  on public.student_reports (user_id, created_at desc);

-- ============================================================================
-- ROW LEVEL SECURITY (STRICT PER-USER ISOLATION)
-- ============================================================================

alter table public.student_profiles enable row level security;
alter table public.student_saved_items enable row level security;
alter table public.student_reports enable row level security;

-- student_profiles policies
drop policy if exists "Users can view their own profile" on public.student_profiles;
create policy "Users can view their own profile"
  on public.student_profiles for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own profile" on public.student_profiles;
create policy "Users can insert their own profile"
  on public.student_profiles for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own profile" on public.student_profiles;
create policy "Users can update their own profile"
  on public.student_profiles for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own profile" on public.student_profiles;
create policy "Users can delete their own profile"
  on public.student_profiles for delete
  using (auth.uid() = user_id);

-- student_saved_items policies
drop policy if exists "Users can view their own saved items" on public.student_saved_items;
create policy "Users can view their own saved items"
  on public.student_saved_items for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own saved items" on public.student_saved_items;
create policy "Users can insert their own saved items"
  on public.student_saved_items for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own saved items" on public.student_saved_items;
create policy "Users can update their own saved items"
  on public.student_saved_items for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own saved items" on public.student_saved_items;
create policy "Users can delete their own saved items"
  on public.student_saved_items for delete
  using (auth.uid() = user_id);

-- student_reports policies
drop policy if exists "Users can view their own reports" on public.student_reports;
create policy "Users can view their own reports"
  on public.student_reports for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own reports" on public.student_reports;
create policy "Users can insert their own reports"
  on public.student_reports for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own reports" on public.student_reports;
create policy "Users can update their own reports"
  on public.student_reports for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own reports" on public.student_reports;
create policy "Users can delete their own reports"
  on public.student_reports for delete
  using (auth.uid() = user_id);

-- ============================================================================
-- AUTO-CREATE PROFILE ROW ON NEW USER REGISTRATION
-- ============================================================================

create or replace function public.handle_new_unlost_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.student_profiles (user_id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''),
    coalesce(new.email, '')
  )
  on conflict (user_id) do nothing;

  insert into public.student_saved_items (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_unlost_user();
