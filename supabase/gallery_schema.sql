-- Run this SQL once in Supabase SQL Editor when enabling Cloud Gallery Storage on Vercel.
-- Also create a PUBLIC Storage bucket named `gallery` in Supabase Dashboard -> Storage.

create table if not exists public.gallery_items (
  id uuid primary key,
  category text not null check (category in ('kien-truc', 'noi-ngoai-that')),
  title_vi text not null,
  title_en text not null,
  note_vi text not null default '',
  note_en text not null default '',
  image_url text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_gallery_items_category_created
  on public.gallery_items (category, created_at desc);

alter table public.gallery_items enable row level security;

-- Public read access for website visitors; writes happen server-side via SUPABASE_SERVICE_ROLE_KEY.
create policy "Public read gallery_items"
  on public.gallery_items
  for select
  using (true);

-- Optional site settings table (stores Seasonal Christmas / Tet effect switches & auto-schedule)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

create policy "Public read site_settings"
  on public.site_settings
  for select
  using (true);
