-- Nayak Catalog — Supabase PostgreSQL Schema & Row Level Security (RLS)
-- Run this in Supabase SQL Editor.

-- 1. Admin Allowlist (no public sign-up; insert your auth.users UUID manually)
create table if not exists admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

-- Helper: checks that the current user is in admin_users AND has verified 2FA (aal2)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  )
  and coalesce(auth.jwt() ->> 'aal', 'aal1') = 'aal2';
$$;

-- 2. Services (editable, addable, and reorderable from /admin)
create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  short_summary text not null,
  who_it_is_for text not null,
  problem_text text not null,
  what_you_get jsonb not null default '[]'::jsonb,
  example_use_cases jsonb not null default '[]'::jsonb,
  what_i_need jsonb not null default '[]'::jsonb,
  timeline text,
  starting_price text,
  is_published boolean not null default true,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

-- 3. Work Items (0 rows initially; no seeded projects)
do $$ begin
  create type work_status as enum ('draft', 'published');
exception when duplicate_object then null; end $$;

do $$ begin
  create type work_type as enum ('Client work', 'Own product', 'Demo');
exception when duplicate_object then null; end $$;

create table if not exists work_items (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  service_slug text references services(slug) on update cascade on delete set null,
  industry text not null,
  work_type work_type not null default 'Client work',
  problem text not null,
  solution text not null,
  result text not null,
  images jsonb not null default '[]'::jsonb,
  video_url text,
  pdf_url text,
  live_url text,
  status work_status not null default 'draft',
  is_featured boolean not null default false,
  sort_order int not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. FAQs
create table if not exists faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  sort_order int not null default 0,
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 5. Testimonials (empty by default; hidden on site until published)
create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  company_role text not null,
  quote text not null,
  is_published boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 6. Site Settings & Legal Copy
create table if not exists site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- 7. Leads (blocked from public/anon; admin-only read/update)
do $$ begin
  create type lead_status as enum (
    'New', 'Replied', 'Call booked', 'Proposal sent', 'Won', 'Lost'
  );
exception when duplicate_object then null; end $$;

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact_channel text not null,
  email text,
  business_type text not null,
  service_needed text not null,
  budget_range text,
  message text not null,
  status lead_status not null default 'New',
  notes text default '',
  follow_up_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Private Client Share Links (revocable, admin-only)
create table if not exists share_links (
  id uuid primary key default gen_random_uuid(),
  token text not null unique,
  client_label text not null,
  work_item_ids uuid[] not null default '{}',
  is_revoked boolean not null default false,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

-- 9. Privacy-friendly Analytics (no cookies, no PII)
create table if not exists analytics_events (
  id bigint generated always as identity primary key,
  event_name text not null,
  page_path text not null,
  created_at timestamptz not null default now()
);

-- Enable RLS on all tables
alter table admin_users enable row level security;
alter table services enable row level security;
alter table work_items enable row level security;
alter table faqs enable row level security;
alter table testimonials enable row level security;
alter table site_settings enable row level security;
alter table leads enable row level security;
alter table share_links enable row level security;
alter table analytics_events enable row level security;

-- Policies: admin_users (no public access)
create policy "admin_users_admin_only" on admin_users
  for all using (auth.uid() = user_id) with check (false);

-- Policies: services
create policy "services_public_read" on services
  for select using (is_published = true or public.is_admin());
create policy "services_admin_write" on services
  for all using (public.is_admin()) with check (public.is_admin());

-- Policies: work_items (drafts blocked for logged-out users)
create policy "work_items_public_published" on work_items
  for select using (status = 'published' or public.is_admin());
create policy "work_items_admin_write" on work_items
  for all using (public.is_admin()) with check (public.is_admin());

-- Policies: faqs
create policy "faqs_public_read" on faqs
  for select using (is_published = true or public.is_admin());
create policy "faqs_admin_write" on faqs
  for all using (public.is_admin()) with check (public.is_admin());

-- Policies: testimonials
create policy "testimonials_public_read" on testimonials
  for select using (is_published = true or public.is_admin());
create policy "testimonials_admin_write" on testimonials
  for all using (public.is_admin()) with check (public.is_admin());

-- Policies: site_settings
create policy "site_settings_public_read" on site_settings
  for select using (true);
create policy "site_settings_admin_write" on site_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- Policies: leads (strictly admin-only; inserts happen via server service role)
create policy "leads_admin_only" on leads
  for all using (public.is_admin()) with check (public.is_admin());

-- Policies: share_links (strictly admin-only; token reads happen via server service role)
create policy "share_links_admin_only" on share_links
  for all using (public.is_admin()) with check (public.is_admin());

-- Policies: analytics_events (admin read only; inserts via server)
create policy "analytics_admin_read" on analytics_events
  for select using (public.is_admin());

-- Storage bucket for work media (images, videos, PDFs)
insert into storage.buckets (id, name, public)
values ('work-media', 'work-media', true)
on conflict (id) do nothing;

create policy "work_media_public_read" on storage.objects
  for select using (bucket_id = 'work-media');

create policy "work_media_admin_insert" on storage.objects
  for insert with check (bucket_id = 'work-media' and public.is_admin());

create policy "work_media_admin_update" on storage.objects
  for update using (bucket_id = 'work-media' and public.is_admin());

create policy "work_media_admin_delete" on storage.objects
  for delete using (bucket_id = 'work-media' and public.is_admin());
