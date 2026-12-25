-- BEYOND EARTH — Security Hardening Migration (additive, idempotent)
-- Addresses:
--   1. Restrict public.profiles SELECT to owner or admin (removes anonymous scraping)
--   2. Prevent cross-user file_path hijacking, path traversal, forged admin_notes,
--      and invalid MIME types on project_submissions INSERT
--   3. Remove internal columns (user_id, admin_notes, reviewed_by) from anon SELECT grant
--   4. Prevent post-approval overwrite/deletion and path traversal in project-files storage bucket
--   5. Enforce email format check on public.founder_messages

-- 1. Profiles: least-privilege SELECT (self or admin only)
drop policy if exists "Profiles are viewable by everyone" on public.profiles;
drop policy if exists "Users can view own profile or admins view all" on public.profiles;

create policy "Users can view own profile or admins view all"
  on public.profiles
  for select
  to authenticated
  using (
    (select auth.uid()) = id
    or (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

revoke select on public.profiles from anon;

-- 2. Project Submissions: harden INSERT checks and column-level anon grants
alter table public.project_submissions
  drop constraint if exists project_submissions_file_path_safe_check,
  drop constraint if exists project_submissions_file_mime_check,
  drop constraint if exists project_submissions_file_name_length_check;

alter table public.project_submissions
  add constraint project_submissions_file_path_safe_check
    check (
      file_path is null
      or (
        file_path not like '%..%'
        and file_path not like '/%'
        and file_path not like '%\%'
        and char_length(file_path) between 3 and 300
      )
    ),
  add constraint project_submissions_file_mime_check
    check (
      file_mime is null
      or file_mime in ('application/pdf', 'image/png', 'image/jpeg', 'image/webp')
    ),
  add constraint project_submissions_file_name_length_check
    check (
      file_name is null
      or char_length(file_name) between 1 and 200
    );

drop policy if exists "Authenticated users insert pending submissions for themselves" on public.project_submissions;

create policy "Authenticated users insert pending submissions for themselves"
  on public.project_submissions
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and status = 'pending'
    and reviewed_by is null
    and reviewed_at is null
    and (admin_notes is null or admin_notes = '')
    and (
      (file_path is null and file_name is null and file_mime is null and file_size_bytes is null)
      or (
        file_path is not null
        and file_name is not null
        and file_mime in ('application/pdf', 'image/png', 'image/jpeg', 'image/webp')
        and file_size_bytes is not null
        and file_size_bytes > 0
        and file_size_bytes <= 10485760
        and split_part(file_path, '/', 1) = (select auth.uid())::text
        and array_length(string_to_array(file_path, '/'), 1) = 2
        and file_path not like '%..%'
        and file_path not like '/%'
        and file_path not like '%\%'
      )
    )
  );

-- Postgres requires revoking table-level SELECT before applying column-level SELECT grants
revoke select on public.project_submissions from anon;
grant select (
  id,
  project_title,
  submitter_name,
  institution,
  category,
  description,
  file_path,
  file_name,
  file_mime,
  file_size_bytes,
  status,
  created_at
) on public.project_submissions to anon;

-- 3. Storage bucket (project-files): prevent path traversal & post-approval content swaps
drop policy if exists "Users upload files into their own uid folder" on storage.objects;
create policy "Users upload files into their own uid folder"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'project-files'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and array_length(storage.foldername(name), 1) = 1
    and name not like '%..%'
    and name not like '/%'
    and name not like '%\%'
  );

drop policy if exists "Users can update own files in project-files bucket" on storage.objects;
create policy "Users can update own files in project-files bucket"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'project-files'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and not exists (
      select 1
      from public.project_submissions ps
      where ps.file_path = name
        and ps.status = 'approved'
    )
  )
  with check (
    bucket_id = 'project-files'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and array_length(storage.foldername(name), 1) = 1
    and name not like '%..%'
    and name not like '/%'
    and name not like '%\%'
    and not exists (
      select 1
      from public.project_submissions ps
      where ps.file_path = name
        and ps.status = 'approved'
    )
  );

drop policy if exists "Users can delete own files or admins can delete any" on storage.objects;
create policy "Users can delete own files or admins can delete any"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'project-files'
    and (
      (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
      or (
        (storage.foldername(name))[1] = (select auth.uid())::text
        and not exists (
          select 1
          from public.project_submissions ps
          where ps.file_path = name
            and ps.status = 'approved'
        )
      )
    )
  );

-- 4. Founder messages: enforce basic email format integrity at DB level
alter table public.founder_messages
  drop constraint if exists founder_messages_sender_email_format_check;

alter table public.founder_messages
  add constraint founder_messages_sender_email_format_check
    check (sender_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');
