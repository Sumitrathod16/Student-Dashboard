-- Run this entire script in Supabase: Project → SQL Editor → New query → Run

create extension if not exists "pgcrypto";

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamptz default now()
);

alter table public.courses enable row level security;

drop policy if exists "Allow public read access" on public.courses;

create policy "Allow public read access"
  on public.courses
  for select
  to anon, authenticated
  using (true);

insert into public.courses (title, progress, icon_name)
select * from (values
  ('Advanced React Patterns', 75, 'Code2'),
  ('Machine Learning Fundamentals', 42, 'Brain'),
  ('UI/UX Design Systems', 88, 'Palette'),
  ('Database Architecture', 31, 'Database')
) as v(title, progress, icon_name)
where not exists (select 1 from public.courses limit 1);
