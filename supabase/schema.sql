-- Platafina: esquema para catálogo + panel admin (Supabase).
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

-- Lectura pública (catálogo)
drop policy if exists "categorias_publicas" on public.categories;
drop policy if exists "productos_publicos" on public.products;
create policy "categorias_publicas" on public.categories for select using (true);
create policy "productos_publicos" on public.products for select using (is_active = true);

-- Admin autenticado (CRUD). Para restringir a un solo correo, reemplaza
-- auth.role() = 'authenticated' por auth.jwt() ->> 'email' = 'tu-correo@dominio.com'
drop policy if exists "admin_categorias_write" on public.categories;
create policy "admin_categorias_write" on public.categories
  for all to authenticated using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "admin_productos_read" on public.products;
create policy "admin_productos_read" on public.products for select to authenticated using (true);

drop policy if exists "admin_productos_write" on public.products;
create policy "admin_productos_write" on public.products
  for all to authenticated using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into public.categories (name, slug, description) values
  ('Anillos', 'anillos', 'Diseños que acompañan cada momento.'),
  ('Collares', 'collares', 'Piezas para llevar cerca del corazón.'),
  ('Aretes', 'aretes', 'Detalles que iluminan tu rostro.'),
  ('Pulseras', 'pulseras', 'Elegancia en cada movimiento.')
on conflict (slug) do nothing;

-- Storage para fotos de productos
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "public_read_product_images" on storage.objects;
create policy "public_read_product_images" on storage.objects
  for select using (bucket_id = 'product-images');

drop policy if exists "admin_upload_product_images" on storage.objects;
create policy "admin_upload_product_images" on storage.objects
  for insert to authenticated with check (bucket_id = 'product-images');

drop policy if exists "admin_update_product_images" on storage.objects;
create policy "admin_update_product_images" on storage.objects
  for update to authenticated using (bucket_id = 'product-images');

drop policy if exists "admin_delete_product_images" on storage.objects;
create policy "admin_delete_product_images" on storage.objects
  for delete to authenticated using (bucket_id = 'product-images');
