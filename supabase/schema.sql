-- QHSE PreventiePlatform - initial database schema
-- Review with IT/security before production use.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'viewer' check (role in ('admin','preventieadviseur','teamleader','viewer')),
  created_at timestamptz not null default now()
);

create table if not exists public.incidents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'onveilige_situatie',
  description text,
  location text,
  severity text not null default 'medium' check (severity in ('low','medium','high','critical')),
  status text not null default 'open' check (status in ('open','investigation','actions','closed')),
  photo_path text,
  reported_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.actions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  priority text not null default 'medium' check (priority in ('low','medium','high','urgent')),
  status text not null default 'open' check (status in ('open','in_progress','blocked','done')),
  responsible_name text,
  due_date date,
  source_type text,
  source_id uuid,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.inspections (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  inspection_type text,
  location text,
  planned_date date,
  completed_at timestamptz,
  inspector_id uuid references auth.users(id),
  findings text,
  status text not null default 'planned' check (status in ('planned','in_progress','completed')),
  created_at timestamptz not null default now()
);

create table if not exists public.equipment_checks (
  id uuid primary key default gen_random_uuid(),
  equipment_name text not null,
  equipment_type text,
  asset_number text,
  last_check date,
  next_check date,
  supplier text,
  status text not null default 'in_order' check (status in ('in_order','attention','overdue')),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.training_records (
  id uuid primary key default gen_random_uuid(),
  employee_name text not null,
  training_name text not null,
  certificate_number text,
  completed_on date,
  expires_on date,
  attachment_path text,
  created_at timestamptz not null default now()
);

create table if not exists public.toolbox_sessions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  session_date date not null,
  quarter text,
  department text,
  attendee_count integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.incidents enable row level security;
alter table public.actions enable row level security;
alter table public.inspections enable row level security;
alter table public.equipment_checks enable row level security;
alter table public.training_records enable row level security;
alter table public.toolbox_sessions enable row level security;

drop policy if exists "users can read own profile" on public.profiles;
create policy "users can read own profile" on public.profiles
  for select to authenticated using (id = auth.uid());

-- Starter policy: authenticated members of this single-company instance can work
-- with operational records. For multiple companies/sites, add tenant/site IDs and
-- membership-based policies before enabling that scenario.
drop policy if exists "authenticated can read incidents" on public.incidents;
drop policy if exists "authenticated can insert incidents" on public.incidents;
drop policy if exists "authenticated can update incidents" on public.incidents;
create policy "authenticated can read incidents" on public.incidents
  for select to authenticated using (true);
create policy "authenticated can insert incidents" on public.incidents
  for insert to authenticated with check (reported_by = auth.uid());
create policy "authenticated can update incidents" on public.incidents
  for update to authenticated using (true) with check (true);

drop policy if exists "authenticated can read actions" on public.actions;
drop policy if exists "authenticated can insert actions" on public.actions;
drop policy if exists "authenticated can update actions" on public.actions;
create policy "authenticated can read actions" on public.actions
  for select to authenticated using (true);
create policy "authenticated can insert actions" on public.actions
  for insert to authenticated with check (created_by = auth.uid());
create policy "authenticated can update actions" on public.actions
  for update to authenticated using (true) with check (true);

-- Private bucket for incident photos.
insert into storage.buckets (id, name, public)
values ('incident-photos', 'incident-photos', false)
on conflict (id) do nothing;

drop policy if exists "authenticated upload incident photos" on storage.objects;
drop policy if exists "authenticated read incident photos" on storage.objects;
create policy "authenticated upload incident photos" on storage.objects
  for insert to authenticated with check (bucket_id = 'incident-photos');
create policy "authenticated read incident photos" on storage.objects
  for select to authenticated using (bucket_id = 'incident-photos');
