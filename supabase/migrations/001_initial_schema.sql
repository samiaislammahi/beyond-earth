-- BEYOND EARTH — Initial Postgres & RLS Schema for Supabase
-- Follows Supabase Postgres & Security Best Practices:
--   * Explicit RLS enabled on every table in public schema
--   * Authorization uses (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' (NEVER user_metadata)
--   * (select auth.uid()) wrapped in scalar subqueries for query plan caching
--   * All foreign keys indexed explicitly
--   * Storage upsert requires INSERT + SELECT + UPDATE policies

-- Enable pgcrypto if not already active (gen_random_uuid)
create extension if not exists pgcrypto with schema extensions;

-- 1. User Profiles (extends auth.users safely for display details only; NEVER store admin role here)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 1 and 120),
  institution text default '' check (char_length(institution) <= 160),
  country text default '' check (char_length(country) <= 100),
  bio text default '' check (char_length(bio) <= 600),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by everyone"
  on public.profiles
  for select
  to anon, authenticated
  using (true);

create policy "Users can insert their own profile"
  on public.profiles
  for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "Users can update their own profile"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- 2. Student Research & Project Submissions (requires Admin Approval before public display)
create table if not exists public.project_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  project_title text not null check (char_length(project_title) between 3 and 180),
  submitter_name text not null check (char_length(submitter_name) between 2 and 120),
  institution text not null check (char_length(institution) between 2 and 160),
  category text not null check (
    category in (
      'Textile Research Projects',
      'Experimental Results',
      'Scientific Posters',
      'Student Innovation',
      'Research Presentations'
    )
  ),
  description text not null check (char_length(description) between 20 and 3000),
  file_path text,
  file_name text,
  file_mime text,
  file_size_bytes integer check (file_size_bytes is null or (file_size_bytes > 0 and file_size_bytes <= 10485760)),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_notes text default '' check (char_length(admin_notes) <= 600),
  reviewed_by uuid references auth.users (id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists project_submissions_user_id_idx on public.project_submissions (user_id);
create index if not exists project_submissions_status_created_idx on public.project_submissions (status, created_at desc);
create index if not exists project_submissions_reviewed_by_idx on public.project_submissions (reviewed_by);

alter table public.project_submissions enable row level security;

create policy "Public reads approved submissions; authors read own; admins read all"
  on public.project_submissions
  for select
  to anon, authenticated
  using (
    status = 'approved'
    or (select auth.uid()) = user_id
    or (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

create policy "Authenticated users insert pending submissions for themselves"
  on public.project_submissions
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and status = 'pending'
    and reviewed_by is null
    and reviewed_at is null
  );

create policy "Only admins can review and approve submissions"
  on public.project_submissions
  for update
  to authenticated
  using ((select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin')
  with check (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
    and status in ('pending', 'approved', 'rejected')
  );

create policy "Authors can delete own pending submissions or admins can delete any"
  on public.project_submissions
  for delete
  to authenticated
  using (
    ((select auth.uid()) = user_id and status = 'pending')
    or (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

-- 3. Quiz Attempts & Learning Progress
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  module_slug text not null check (char_length(module_slug) between 2 and 80),
  category text not null check (char_length(category) between 2 and 80),
  score integer not null check (score >= 0),
  total_questions integer not null check (total_questions > 0 and score <= total_questions),
  percentage numeric(5, 2) generated always as (round((score::numeric / total_questions::numeric) * 100, 2)) stored,
  answers_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists quiz_attempts_user_id_created_idx on public.quiz_attempts (user_id, created_at desc);

alter table public.quiz_attempts enable row level security;

create policy "Users can view their own quiz attempts"
  on public.quiz_attempts
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert their own quiz attempts"
  on public.quiz_attempts
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- 4. Virtual Lab Digital Observation Logs
create table if not exists public.lab_observations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  experiment_slug text not null check (char_length(experiment_slug) between 2 and 80),
  substrate text not null check (char_length(substrate) between 2 and 80),
  treatment text not null check (char_length(treatment) between 2 and 80),
  w1_grams numeric(10, 4) not null check (w1_grams > 0),
  w2_grams numeric(10, 4) not null check (w2_grams >= 0),
  add_on_percent numeric(8, 2) not null,
  notes text default '' check (char_length(notes) <= 1000),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists lab_observations_user_id_idx on public.lab_observations (user_id, created_at desc);

alter table public.lab_observations enable row level security;

create policy "Users can read own observation tables"
  on public.lab_observations
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own observation tables"
  on public.lab_observations
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own observation tables"
  on public.lab_observations
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- 5. Community Q&A & Collaboration Posts (Virtual Lab + NASA Glenn Connect)
create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  author_name text not null check (char_length(author_name) between 2 and 120),
  author_institution text default '' check (char_length(author_institution) <= 160),
  space_scope text not null default 'nasa_connect' check (space_scope in ('nasa_connect', 'virtual_lab')),
  post_type text not null check (
    post_type in ('ask_scientist', 'discussion', 'collaboration', 'expert_answer')
  ),
  title text not null check (char_length(title) between 4 and 180),
  body text not null check (char_length(body) between 10 and 3000),
  target_researcher text default '' check (char_length(target_researcher) <= 120),
  consent_to_forward_nasa boolean not null default false,
  parent_id uuid references public.community_posts (id) on delete cascade,
  is_expert_verified boolean not null default false,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists community_posts_scope_type_idx on public.community_posts (space_scope, post_type, created_at desc);
create index if not exists community_posts_user_id_idx on public.community_posts (user_id);
create index if not exists community_posts_parent_id_idx on public.community_posts (parent_id);

alter table public.community_posts enable row level security;

create policy "Community posts are readable by everyone"
  on public.community_posts
  for select
  to anon, authenticated
  using (true);

create policy "Authenticated users create community posts safely"
  on public.community_posts
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and (
      (post_type <> 'expert_answer' and is_expert_verified = false)
      or (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
    )
  );

create policy "Authors can delete own posts or admins can moderate"
  on public.community_posts
  for delete
  to authenticated
  using (
    (select auth.uid()) = user_id
    or (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

-- 6. Founder Contact Form Messages
create table if not exists public.founder_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null check (char_length(sender_name) between 2 and 120),
  sender_email text not null check (char_length(sender_email) between 5 and 200),
  organization text default '' check (char_length(organization) <= 160),
  subject text not null check (char_length(subject) between 3 and 180),
  message text not null check (char_length(message) between 10 and 3000),
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.founder_messages enable row level security;

create policy "Anyone can submit a message to the founder"
  on public.founder_messages
  for insert
  to anon, authenticated
  with check (true);

create policy "Only admins can read founder inbox messages"
  on public.founder_messages
  for select
  to authenticated
  using ((select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin');

-- 7. Supabase Storage Bucket for Student Project Files
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-files',
  'project-files',
  false,
  10485760,
  array['application/pdf', 'image/png', 'image/jpeg', 'image/webp']
)
on conflict (id) do nothing;

-- Storage RLS: users upload/read/upsert within their own auth.uid() prefix; admins read all;
-- approved files can be read via signed URLs or public policy once approved.
create policy "Users upload files into their own uid folder"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'project-files'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Users read own files, approved project files, or admin reads all"
  on storage.objects
  for select
  to anon, authenticated
  using (
    bucket_id = 'project-files'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
      or exists (
        select 1
        from public.project_submissions ps
        where ps.file_path = name
          and ps.status = 'approved'
      )
    )
  );

create policy "Users can update own files in project-files bucket"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'project-files'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'project-files'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Users can delete own files or admins can delete any"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'project-files'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
    )
  );

-- 8. Explicit least-privilege table grants for Supabase Data API (required when default public grants are restricted)
grant usage on schema public to anon, authenticated;

grant select on public.profiles to anon;
grant select, insert, update on public.profiles to authenticated;

grant select on public.project_submissions to anon;
grant select, insert, update, delete on public.project_submissions to authenticated;

grant select, insert on public.quiz_attempts to authenticated;

grant select, insert, delete on public.lab_observations to authenticated;

grant select on public.community_posts to anon;
grant select, insert, delete on public.community_posts to authenticated;

grant insert on public.founder_messages to anon;
grant select, insert on public.founder_messages to authenticated;
