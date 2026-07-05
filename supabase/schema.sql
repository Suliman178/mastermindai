-- MastermindAI — Supabase schema
-- Run this in the Supabase SQL editor (one time).

-- ─────────────────────────── Tables ───────────────────────────

create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text,
  email text,
  avatar_url text,
  created_at timestamptz default now()
);

create table if not exists public.purchases (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  course_slug text not null,           -- 'chatgpt' | 'claude' | 'midjourney' | 'gemini' | 'all-access'
  stripe_session_id text,
  stripe_payment_intent text,
  amount_paid integer,                 -- cents
  currency text default 'eur',
  status text default 'active',
  purchased_at timestamptz default now()
);
create index if not exists purchases_user_idx on public.purchases(user_id);

create table if not exists public.lesson_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  course_slug text not null,
  lesson_slug text not null,
  completed_at timestamptz default now(),
  unique (user_id, course_slug, lesson_slug)
);
create index if not exists lesson_progress_user_idx on public.lesson_progress(user_id);

create table if not exists public.certificates (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  course_slug text not null,
  issued_at timestamptz default now(),
  certificate_url text,
  unique (user_id, course_slug)
);

-- ──────────────── Auto-create a profile on signup ────────────────

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ─────────────────────── Row Level Security ───────────────────────
-- Every table: users can only read their own rows. Writes to purchases /
-- certificates happen via the service-role key (Stripe webhook, cert route),
-- which bypasses RLS.

alter table public.profiles enable row level security;
alter table public.purchases enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.certificates enable row level security;

-- profiles
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_upsert_own" on public.profiles
  for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- purchases (read-only for users)
create policy "purchases_select_own" on public.purchases
  for select using (auth.uid() = user_id);

-- lesson_progress (full CRUD on own rows)
create policy "progress_select_own" on public.lesson_progress
  for select using (auth.uid() = user_id);
create policy "progress_insert_own" on public.lesson_progress
  for insert with check (auth.uid() = user_id);
create policy "progress_update_own" on public.lesson_progress
  for update using (auth.uid() = user_id);
create policy "progress_delete_own" on public.lesson_progress
  for delete using (auth.uid() = user_id);

-- certificates (read-only for users)
create policy "certificates_select_own" on public.certificates
  for select using (auth.uid() = user_id);

-- ─────────────────────── Storage (certificates) ───────────────────────
-- Create a bucket named "certificates" in the Storage UI (public read), or:
insert into storage.buckets (id, name, public)
values ('certificates', 'certificates', true)
on conflict (id) do nothing;
