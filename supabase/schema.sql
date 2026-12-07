-- HIKADO content studio — Supabase schema
-- Run this once in the Supabase SQL editor (Dashboard → SQL → New query).
-- It is idempotent: safe to run again if you need to repair a policy.
--
-- What it creates:
--   public.site_content  one row, JSON content for the public page
--   public.site_admins   the allow-list of editor accounts
--   public.is_site_admin() security-definer helper used by RLS and Storage
--   site-images          public Storage bucket, writable only by site admins

-- Tables -------------------------------------------------------------------

create table if not exists public.site_content (
  id text primary key,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

create table if not exists public.site_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
alter table public.site_admins enable row level security;

-- Admin check --------------------------------------------------------------

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.site_admins
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_site_admin() from public;
grant execute on function public.is_site_admin() to authenticated;

-- Table permissions --------------------------------------------------------

-- site_content is publicly readable (the page needs it) but only admins write.
grant select on table public.site_content to anon, authenticated;
grant insert, update, delete on table public.site_content to authenticated;

-- site_admins is intentionally not granted to API roles. Manage it from the
-- SQL editor or with the service role. RLS plus no policies keeps it closed.
revoke all on table public.site_admins from anon, authenticated;
revoke all on table public.site_admins from public;

-- Content row policies -----------------------------------------------------

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
on public.site_content
for select
to anon, authenticated
using (id = 'main');

drop policy if exists "Admins can write site content" on public.site_content;
create policy "Admins can write site content"
on public.site_content
for all
to authenticated
using (public.is_site_admin())
with check (public.is_site_admin());

-- Seed the single content row. The studio merges this JSON over the defaults
-- in src/data/site.ts, so an empty object is a valid starting point.
insert into public.site_content (id, content)
values ('main', '{}'::jsonb)
on conflict (id) do nothing;

-- Storage ------------------------------------------------------------------

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'site-images',
  'site-images',
  true,
  15728640,
  array['image/webp', 'image/jpeg', 'image/png', 'image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read site images" on storage.objects;
create policy "Public can read site images"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'site-images');

drop policy if exists "Admins can upload site images" on storage.objects;
create policy "Admins can upload site images"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'site-images'
  and public.is_site_admin()
);

drop policy if exists "Admins can update site images" on storage.objects;
create policy "Admins can update site images"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'site-images'
  and public.is_site_admin()
)
with check (
  bucket_id = 'site-images'
  and public.is_site_admin()
);

drop policy if exists "Admins can delete site images" on storage.objects;
create policy "Admins can delete site images"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'site-images'
  and public.is_site_admin()
);

-- Add an editor -------------------------------------------------------------
-- 1. Create the user in Supabase Authentication → Users.
-- 2. Run this with the editor's email:
--
-- insert into public.site_admins (user_id)
-- select id
-- from auth.users
-- where email = 'editor@example.com'
-- on conflict (user_id) do nothing;
