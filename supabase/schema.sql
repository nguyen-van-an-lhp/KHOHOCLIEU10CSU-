-- 1. Enable UUID extension
create extension if not exists "uuid-ossp";

-- 2. Create 'materials' table
create table if not exists materials (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  subject text not null check (subject in ('math', 'english', 'history', 'physics', 'chemistry', 'other')),
  type text not null check (type in ('theory', 'exercise')),
  tags text[] default '{}',
  description text,
  file_url text not null,
  file_name text,
  file_type text,
  file_size_bytes bigint,
  visibility text default 'public' check (visibility in ('public', 'hidden')),
  download_count bigint default 0,
  published_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. Create 'download_logs' table
create table if not exists download_logs (
  id uuid primary key default uuid_generate_v4(),
  material_id uuid references materials(id) on delete set null,
  downloaded_at timestamptz default now(),
  user_agent text,
  ip_hash text
);

-- 4. NEW: Create 'announcements' table for Dashboard
create table if not exists announcements (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  content text,
  type text not null check (type in ('notice', 'schedule', 'exam', 'alert')),
  is_active boolean default true,
  author_name text default 'Ban Cán Sự',
  created_at timestamptz default now()
);

-- 5. Enable Row Level Security (RLS)
alter table materials enable row level security;
alter table download_logs enable row level security;
alter table announcements enable row level security;

-- 6. Define RLS Policies

-- MATERIALS
create policy "Public materials are viewable by everyone"
  on materials for select using ( visibility = 'public' );
create policy "Admins can do everything with materials"
  on materials for all using ( auth.role() = 'authenticated' );

-- DOWNLOAD LOGS
create policy "Public can insert download logs"
  on download_logs for insert with check ( true );
create policy "Admins can view download logs"
  on download_logs for select using ( auth.role() = 'authenticated' );

-- ANNOUNCEMENTS
create policy "Public can view active announcements"
  on announcements for select using ( is_active = true );
create policy "Admins can do everything with announcements"
  on announcements for all using ( auth.role() = 'authenticated' );

-- 7. Setup Storage Bucket 'materials'
insert into storage.buckets (id, name, public)
values ('materials', 'materials', true)
on conflict (id) do nothing;

create policy "Public Access"
  on storage.objects for select using ( bucket_id = 'materials' );
create policy "Auth Upload"
  on storage.objects for insert with check ( bucket_id = 'materials' and auth.role() = 'authenticated' );
create policy "Auth Update"
  on storage.objects for update using ( bucket_id = 'materials' and auth.role() = 'authenticated' );
create policy "Auth Delete"
  on storage.objects for delete using ( bucket_id = 'materials' and auth.role() = 'authenticated' );
