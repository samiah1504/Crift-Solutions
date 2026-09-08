-- Crift Solutions — initial schema
-- Run via the Supabase SQL editor or `supabase db push`.

-- =========================================================
-- Reference content (mirrors the structured TypeScript data;
-- lets content move into the database later without a schema change)
-- =========================================================

create table if not exists public.industries (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  card_hook text,
  content jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.solutions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null,
  promise text,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =========================================================
-- Leads
-- =========================================================

create type public.lead_status as enum (
  'new', 'contacted', 'qualified', 'proposal', 'won', 'lost'
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- contact details
  name text not null,
  company_name text,
  email text not null,
  phone text,

  -- business context
  industry text,
  company_size text,
  current_tools text,
  problems text,
  interested_solutions text[] not null default '{}',
  budget_range text,
  message text,

  -- attribution
  source text,
  medium text,
  campaign text,
  utm_term text,
  utm_content text,
  gclid text,
  fbclid text,
  landing_page text,
  referrer text,

  -- pipeline
  status public.lead_status not null default 'new',
  notes text
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);
create index if not exists leads_industry_idx on public.leads (industry);

-- Track which solutions a lead expressed interest in (normalised, for reporting)
create table if not exists public.lead_solution_interests (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  solution_slug text not null,
  created_at timestamptz not null default now(),
  unique (lead_id, solution_slug)
);

-- =========================================================
-- Consultation requests & newsletter
-- =========================================================

create table if not exists public.consultation_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  lead_id uuid references public.leads (id) on delete set null,
  preferred_channel text,   -- whatsapp | phone | email
  preferred_time text,
  status text not null default 'requested'
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique,
  source text,
  is_active boolean not null default true
);

-- =========================================================
-- Site settings (simple key/value for future CMS-ish needs)
-- =========================================================

create table if not exists public.site_settings (
  key text primary key,
  value jsonb,
  updated_at timestamptz not null default now()
);

-- =========================================================
-- updated_at trigger
-- =========================================================

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at
  before update on public.leads
  for each row execute function public.set_updated_at();

-- =========================================================
-- Row Level Security
--
-- Model:
--  * anon key (browser): NO access to any table below. Lead inserts go
--    through the Next.js API route using the service-role key.
--  * authenticated users (admin staff signed in via Supabase Auth):
--    read/update access for the admin dashboard.
--  * service role bypasses RLS by design (server-side only).
-- =========================================================

alter table public.industries enable row level security;
alter table public.solutions enable row level security;
alter table public.leads enable row level security;
alter table public.lead_solution_interests enable row level security;
alter table public.consultation_requests enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.site_settings enable row level security;

-- Public reference content is readable by anyone (harmless, cacheable).
create policy "industries are publicly readable"
  on public.industries for select using (true);
create policy "solutions are publicly readable"
  on public.solutions for select using (true);

-- Admin (any authenticated user) can manage leads and related records.
-- If you later add non-admin authenticated users, tighten these to a
-- role claim (e.g. auth.jwt() ->> 'role' = 'admin').
create policy "authenticated can read leads"
  on public.leads for select to authenticated using (true);
create policy "authenticated can update leads"
  on public.leads for update to authenticated using (true) with check (true);

create policy "authenticated can read lead interests"
  on public.lead_solution_interests for select to authenticated using (true);

create policy "authenticated can read consultation requests"
  on public.consultation_requests for select to authenticated using (true);
create policy "authenticated can update consultation requests"
  on public.consultation_requests for update to authenticated using (true) with check (true);

create policy "authenticated can read newsletter subscribers"
  on public.newsletter_subscribers for select to authenticated using (true);

create policy "authenticated can read site settings"
  on public.site_settings for select to authenticated using (true);
create policy "authenticated can upsert site settings"
  on public.site_settings for all to authenticated using (true) with check (true);
