-- ============================================================
-- ARCHANGEL — Database Setup
-- Run this in Supabase SQL Editor (supabase.com → SQL Editor)
-- ============================================================

-- 1. Services table (the six buckets)
create table public.services (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text not null unique,
  summary text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 2. Projects table (portfolio work)
create table public.projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  client text,
  year int,
  service_id uuid references public.services(id),
  description text,
  featured boolean default false,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 3. Project media (images and videos per project)
create table public.project_media (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references public.projects(id) on delete cascade,
  storage_path text not null,
  alt_text text,
  is_cover boolean default false,
  type text default 'image',
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 4. Proposals table (Phase 2 — client intake form)
create table public.proposals (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  company text,
  phone text,
  project_type text,
  budget_range text,
  timeline text,
  description text,
  referral_source text,
  status text default 'new',
  created_at timestamptz default now()
);

-- ============================================================
-- Row Level Security
-- ============================================================

-- Enable RLS on all tables
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.project_media enable row level security;
alter table public.proposals enable row level security;

-- Public can READ services, projects, and images
create policy "Public can view services" on public.services
  for select using (true);

create policy "Public can view projects" on public.projects
  for select using (true);

create policy "Public can view project media" on public.project_media
  for select using (true);

-- Public can INSERT proposals (form submissions)
create policy "Public can submit proposals" on public.proposals
  for insert with check (true);

-- ============================================================
-- Seed services data
-- ============================================================

insert into public.services (name, slug, summary, sort_order) values
  ('Graphic Design', 'graphic-design', 'Print, packaging and digital systems for releases, runs and rotations. Cover-out, label-ready, road-tested.', 1),
  ('Media Direction', 'media-direction', 'Creative direction for moving image — videos, tour content, short-form rotations and documentary cuts.', 2),
  ('Stage Design', 'stage-design', 'Set design, lighting direction, visual programming. Show-deck through tech rider and load-in.', 3),
  ('Activations', 'activations', 'Launch events, pop-ups, brand partnerships and press showcases. Off-stage moments, on-brand.', 4),
  ('Social Media', 'social-media', 'Channel strategy, asset production and campaign rollout. Steady cadence, sharp drops.', 5);

-- ============================================================
-- Storage bucket for project images
-- ============================================================

insert into storage.buckets (id, name, public)
  values ('portfolio', 'portfolio', true);

-- Allow public to read images
create policy "Public can view portfolio images" on storage.objects
  for select using (bucket_id = 'portfolio');

-- Allow authenticated users to upload images
create policy "Authenticated can upload portfolio images" on storage.objects
  for insert with check (bucket_id = 'portfolio');

create policy "Authenticated can update portfolio images" on storage.objects
  for update using (bucket_id = 'portfolio');

create policy "Authenticated can delete portfolio images" on storage.objects
  for delete using (bucket_id = 'portfolio');
