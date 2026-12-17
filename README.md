# Platafina

Catálogo web de joyas de plata 925 en Chile, construido con **Next.js 16 + Tailwind v4 + Supabase** y pensado para publicarse **gratis en Vercel**, igual que `finanzas-app`.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Supabase (PostgreSQL, plan gratuito) para productos y categorías
- Deploy automático desde GitHub a Vercel (plan Hobby gratuito)
- Moneda CLP, formato `es-CL`, consultas por WhatsApp

## Desarrollo local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre http://localhost:3000. Si no configuras Supabase, la app muestra productos de ejemplo.

## Supabase (gratis)

1. Crea un proyecto en https://supabase.com/dashboard
2. Ejecuta `supabase/schema.sql` en SQL Editor
3. Copia `Project URL` y `anon public key` a `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Agrega productos en la tabla `products` (campos: `name`, `slug`, `description`, `price`, `image_url`, `category_id`, `featured`, `is_new`, `is_active`, `stock`).
5. Sube las fotos a Supabase Storage y pega la URL pública en `image_url`.

## Deploy gratis en Vercel

1. Sube este folder a GitHub (`platafina`).
2. En Vercel → Add New → Project → importa el repo.
3. Framework: Next.js (detectado automáticamente).
4. Environment variables (Settings → Environment variables):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (ej. `https://platafina.vercel.app`)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` (ej. `56912345678`)
5. Deploy. Cada push a `main` publica automáticamente.

## Estructura

```
src/
  app/
    page.tsx                 # Home
    catalogo/page.tsx        # Catálogo con filtro por categoría y búsqueda
    producto/[slug]/page.tsx # Ficha de producto + relacionados
    contacto/page.tsx        # Contacto / WhatsApp
  components/                # Header, Footer, ProductCard
  lib/data.ts                # Acceso a Supabase + datos demo + helpers CLP/WhatsApp
supabase/schema.sql          # Tablas y policies públicas de solo lectura
```
