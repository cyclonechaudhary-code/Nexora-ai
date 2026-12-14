-- NEXORA AI: leads table. Paste into Supabase > SQL Editor > Run.
create extension if not exists pgcrypto;

create table if not exists public.leads (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  source         text not null check (source in ('audit', 'strategy-call', 'contact')),
  name           text not null check (char_length(name) between 1 and 120),
  email          text not null check (char_length(email) between 3 and 254),
  company        text not null check (char_length(company) between 1 and 160),
  country        text,
  industry       text,
  interest       text,
  message        text check (char_length(message) <= 4000),
  preferred_date date,
  preferred_time text,
  budget         text,
  consent        boolean not null default false check (consent = true),
  status         text not null default 'new'
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_email_idx on public.leads (email);

-- Row Level Security: the website (anon key) may INSERT only. It can never read leads.
alter table public.leads enable row level security;

drop policy if exists "Website can insert leads" on public.leads;
create policy "Website can insert leads"
  on public.leads for insert to anon
  with check (consent = true and status = 'new');

-- You read and manage leads in Supabase Table Editor (or Make.com with a service-role key).
