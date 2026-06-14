create extension if not exists pgcrypto;

create table if not exists public.letters (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  nickname text,
  category text not null check (category in ('爱情', '失恋', '暗恋', '孤独', '人生迷茫')),
  content text not null,
  reply text,
  is_public boolean not null default false,
  status text not null default 'new' check (status in ('new', 'replied', 'archived')),
  created_at timestamptz not null default now(),
  replied_at timestamptz
);

create index if not exists letters_slug_idx on public.letters (slug);
create index if not exists letters_public_created_idx on public.letters (is_public, created_at desc);
create index if not exists letters_status_created_idx on public.letters (status, created_at desc);

alter table public.letters enable row level security;

-- The MVP reads and writes through server actions with SUPABASE_SERVICE_ROLE_KEY.
-- Keep RLS closed for browser clients; add policies later if you introduce client-side Supabase access.
