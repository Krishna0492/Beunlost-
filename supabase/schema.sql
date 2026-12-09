-- ============================================================================
-- UNLOST (BeUnlost) — Complete Supabase Database Schema & Row Level Security
-- Run this idempotent script in Supabase Dashboard -> SQL Editor.
-- Preserves existing workspace tables AND adds normalized per-student tables:
--   1. profiles               (student identity & optional academic/financial profile)
--   2. career_assessments     (Career DNA & aptitude assessment summaries + scores)
--   3. assessment_answers     (normalized per-question responses linked via FK)
--   4. saved_careers          (shortlisted careers with unique constraint)
--   5. saved_colleges         (shortlisted colleges with unique constraint)
--   6. saved_scholarships     (shortlisted scholarships & application status)
--   7. student_goals          (personal learning goals & completion status)
--   8. learning_progress      (roadmap milestones & skill mastery progress)
-- Plus backward-compatible tables: student_profiles, student_saved_items, student_reports.
-- Every table strictly enforces auth.uid() = user_id via Row Level Security.
-- ============================================================================

create extension if not exists pgcrypto;

-- Helper trigger function for updated_at timestamps
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- 1. NORMALIZED STUDENT TABLES
-- ============================================================================

-- 1a. Student Profiles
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

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

-- 1b. Career Assessments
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

-- 1c. Normalized Assessment Answers (FK -> career_assessments)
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

create index if not exists idx_assessment_answers_assessment
  on public.assessment_answers (assessment_id);
create index if not exists idx_assessment_answers_user
  on public.assessment_answers (user_id);

-- 1d. Saved Careers
create table if not exists public.saved_careers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  career_id text not null,
  notes text not null default '',
  created_at timestamptz not null default now(),
  unique (user_id, career_id)
);

create index if not exists idx_saved_careers_user
  on public.saved_careers (user_id, created_at desc);

-- 1e. Saved Colleges
create table if not exists public.saved_colleges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  college_id text not null,
  notes text not null default '',
  created_at timestamptz not null default now(),
  unique (user_id, college_id)
);

create index if not exists idx_saved_colleges_user
  on public.saved_colleges (user_id, created_at desc);

-- 1f. Saved Scholarships
create table if not exists public.saved_scholarships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  scholarship_id text not null,
  status text not null default 'Saved',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, scholarship_id)
);

drop trigger if exists trg_saved_scholarships_updated_at on public.saved_scholarships;
create trigger trg_saved_scholarships_updated_at
  before update on public.saved_scholarships
  for each row execute procedure public.set_updated_at();

-- 1g. Student Goals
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

create index if not exists idx_student_goals_user
  on public.student_goals (user_id, created_at desc);

drop trigger if exists trg_student_goals_updated_at on public.student_goals;
create trigger trg_student_goals_updated_at
  before update on public.student_goals
  for each row execute procedure public.set_updated_at();

-- 1h. Learning Progress (Roadmap Milestones & Skills Hub Mastery)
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

create index if not exists idx_learning_progress_user
  on public.learning_progress (user_id, item_type);

drop trigger if exists trg_learning_progress_updated_at on public.learning_progress;
create trigger trg_learning_progress_updated_at
  before update on public.learning_progress
  for each row execute procedure public.set_updated_at();

-- ============================================================================
-- 2. BACKWARD-COMPATIBLE WORKSPACE SNAPSHOT TABLES (PRESERVED NON-DESTRUCTIVELY)
-- ============================================================================

create table if not exists public.student_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  profile_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.student_saved_items (
  user_id uuid primary key references auth.users (id) on delete cascade,
  bookmarks jsonb not null default '{"careers":[],"roadmaps":[],"colleges":[],"exams":[],"skills":[],"scholarships":[]}'::jsonb,
  scholarship_statuses jsonb not null default '{}'::jsonb,
  completed_milestones jsonb not null default '[]'::jsonb,
  completed_skills jsonb not null default '[]'::jsonb,
  weekly_goals jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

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
-- 3. ROW LEVEL SECURITY (STRICT PER-USER ISOLATION ON EVERY TABLE)
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.career_assessments enable row level security;
alter table public.assessment_answers enable row level security;
alter table public.saved_careers enable row level security;
alter table public.saved_colleges enable row level security;
alter table public.saved_scholarships enable row level security;
alter table public.student_goals enable row level security;
alter table public.learning_progress enable row level security;
alter table public.student_profiles enable row level security;
alter table public.student_saved_items enable row level security;
alter table public.student_reports enable row level security;

-- Helper block to define uniform owner-only CRUD policies across all tables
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
    'learning_progress',
    'student_profiles',
    'student_saved_items',
    'student_reports'
  ];
begin
  foreach tbl in array tables loop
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

-- ============================================================================
-- 4. AUTO-PROVISION PROFILE ON NEW USER SIGN-UP
-- ============================================================================

create or replace function public.handle_new_unlost_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text := coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', '');
  v_email text := coalesce(new.email, '');
begin
  insert into public.profiles (user_id, full_name, email)
  values (new.id, v_name, v_email)
  on conflict (user_id) do nothing;

  insert into public.student_profiles (user_id, full_name, email)
  values (new.id, v_name, v_email)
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
