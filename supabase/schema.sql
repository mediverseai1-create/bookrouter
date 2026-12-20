-- BookRouter schema. Run in Supabase SQL editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text, created_at timestamptz default now()
);
-- Written only by the service role (payment webhook / admin). Users can read their own row.
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  status text not null default 'active',
  stripe_session_id text, updated_at timestamptz default now()
);
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text, plan text, amount_cents int, stripe_session_id text unique, created_at timestamptz default now()
);
create table if not exists public.reps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, email text not null, territory text, weight int not null default 1 check (weight between 1 and 10),
  active boolean not null default true, created_at timestamptz default now()
);
create table if not exists public.rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, priority int not null default 100,
  field text not null check (field in ('size','source','email_domain','company')),
  operator text not null check (operator in ('gte','lte','eq','contains')),
  value text not null, rep_id uuid references public.reps(id) on delete set null,
  active boolean not null default true, created_at timestamptz default now()
);
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, email text not null, company text, size int, message text, source text default 'manual',
  score int not null default 0, status text not null default 'new' check (status in ('new','qualified','disqualified','booked')),
  qualification jsonb, assigned_rep_id uuid references public.reps(id) on delete set null,
  routed_by text, created_at timestamptz default now()
);
create table if not exists public.meetings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lead_id uuid references public.leads(id) on delete cascade, rep_id uuid references public.reps(id) on delete set null,
  starts_at timestamptz not null, status text not null default 'scheduled' check (status in ('scheduled','held','no_show','cancelled')),
  created_at timestamptz default now()
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, created_at timestamptz default now()
);
create index if not exists leads_user_created on public.leads(user_id, created_at desc);
create index if not exists meetings_user_start on public.meetings(user_id, starts_at);
create index if not exists usage_user_kind on public.usage_events(user_id, kind, created_at);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payments enable row level security;
alter table public.reps enable row level security;
alter table public.rules enable row level security;
alter table public.leads enable row level security;
alter table public.meetings enable row level security;
alter table public.usage_events enable row level security;

create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);
create policy "own subscription read" on public.subscriptions for select using (auth.uid() = user_id);
create policy "own payments read" on public.payments for select using (auth.uid() = user_id);
create policy "own reps" on public.reps for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own rules" on public.rules for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own leads" on public.leads for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own meetings" on public.meetings for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own usage read" on public.usage_events for select using (auth.uid() = user_id);
create policy "own usage insert" on public.usage_events for insert with check (auth.uid() = user_id);

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, email, full_name) values (new.id, new.email, new.raw_user_meta_data->>'full_name') on conflict do nothing;
  insert into public.subscriptions(user_id) values (new.id) on conflict do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
