-- ============================================================================
-- UNLOST Migration 001: Normalized Student Career Tables + RLS
-- Safe to run on an existing Supabase project that already ran the initial schema.
-- Copies existing student_profiles rows into public.profiles non-destructively.
-- ============================================================================

-- Run supabase/schema.sql first (or run this file standalone — all statements are idempotent).
create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  education_level text not null default '',
  stream text not null default '',
  board text not null default '',
  city text not null default '',
  state text not null default '',
  country text not null default 'India',
  class10_marks text not null default '',
  class12_marks text not null default '',
  preferred_degree text not null default '',
  family_income_range text not null default '',
  education_budget text not null default '',
  weekly_goal_hours integer not null default 10 check (weekly_goal_hours >= 0 and weekly_goal_hours <= 100),
  career_goals jsonb not null default '[]'::jsonb,
  extra_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.career_assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  assessment_type text not null default 'career-dna',
  title text not null default 'Career DNA Assessment',
  personality_overview text not null default '',
  trait_scores jsonb not null default '{}'::jsonb,
  strengths jsonb not null default '[]'::jsonb,
  growth_areas jsonb not null default '[]'::jsonb,
  recommended_careers jsonb not null default '[]'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  completed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists idx_career_assessments_user_completed
  on public.career_assessments (user_id, completed_at desc);

create table if not exists public.assessment_answers (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.career_assessments (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id text not null,
  category text not null default '',
  selected_option_index integer not null check (selected_option_index >= 0),
  selected_label text not null default '',
  created_at timestamptz not null default now(),
  unique (assessment_id, question_id)
);

create table if not exists public.saved_careers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  career_id text not null,
  notes text not null default '',
  created_at timestamptz not null default now(),
  unique (user_id, career_id)
);

create table if not exists public.saved_colleges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  college_id text not null,
  notes text not null default '',
  created_at timestamptz not null default now(),
  unique (user_id, college_id)
);

create table if not exists public.saved_scholarships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  scholarship_id text not null,
  status text not null default 'Saved',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, scholarship_id)
);

create table if not exists public.student_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  client_goal_id text not null,
  title text not null,
  is_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, client_goal_id)
);

create table if not exists public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  item_type text not null check (item_type in ('milestone', 'skill', 'exam', 'roadmap')),
  item_id text not null,
  status text not null default 'completed',
  progress_percent integer not null default 100 check (progress_percent >= 0 and progress_percent <= 100),
  updated_at timestamptz not null default now(),
  unique (user_id, item_type, item_id)
);

-- Non-destructive backfill from student_profiles -> profiles if student_profiles exists
do $$
begin
  if exists (
    select 1 from information_schema.tables
    where table_schema = 'public' and table_name = 'student_profiles'
  ) then
    insert into public.profiles (user_id, full_name, email, extra_data)
    select sp.user_id, sp.full_name, sp.email, sp.profile_data
    from public.student_profiles sp
    on conflict (user_id) do nothing;
  end if;
end;
$$;

-- Enable strict owner-only RLS on every normalized table
do $$
declare
  tbl text;
  tables text[] := array[
    'profiles',
    'career_assessments',
    'assessment_answers',
    'saved_careers',
    'saved_colleges',
    'saved_scholarships',
    'student_goals',
    'learning_progress'
  ];
begin
  foreach tbl in array tables loop
    execute format('alter table public.%I enable row level security', tbl);
    execute format('drop policy if exists "Owner select on %I" on public.%I', tbl, tbl);
    execute format('create policy "Owner select on %I" on public.%I for select using (auth.uid() = user_id)', tbl, tbl);
    execute format('drop policy if exists "Owner insert on %I" on public.%I', tbl, tbl);
    execute format('create policy "Owner insert on %I" on public.%I for insert with check (auth.uid() = user_id)', tbl, tbl);
    execute format('drop policy if exists "Owner update on %I" on public.%I', tbl, tbl);
    execute format('create policy "Owner update on %I" on public.%I for update using (auth.uid() = user_id) with check (auth.uid() = user_id)', tbl, tbl);
    execute format('drop policy if exists "Owner delete on %I" on public.%I', tbl, tbl);
    execute format('create policy "Owner delete on %I" on public.%I for delete using (auth.uid() = user_id)', tbl, tbl);
  end loop;
end;
$$;
