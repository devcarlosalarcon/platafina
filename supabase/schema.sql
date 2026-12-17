-- Platafina: esquema mínimo para catálogo de joyas de plata.
-- Ejecutar en Supabase SQL Editor.

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  short_description text,
  price numeric(12, 0) not null check (price >= 0),
  compare_at_price numeric(12, 0),
  material text not null default 'Plata 925',
  image_url text,
  category_id uuid references public.categories(id) on delete set null,
  featured boolean not null default false,
  is_new boolean not null default false,
  is_active boolean not null default true,
  stock integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;
alter table public.products enable row level security;

create policy "categorias_publicas" on public.categories for select using (true);
create policy "productos_publicos" on public.products for select using (is_active = true);

insert into public.categories (name, slug, description) values
  ('Anillos', 'anillos', 'Diseños que acompañan cada momento.'),
  ('Collares', 'collares', 'Piezas para llevar cerca del corazón.'),
  ('Aretes', 'aretes', 'Detalles que iluminan tu rostro.'),
  ('Pulseras', 'pulseras', 'Elegancia en cada movimiento.')
on conflict (slug) do nothing;
