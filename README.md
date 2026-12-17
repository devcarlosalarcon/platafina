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
2. Ejecuta `supabase/schema.sql` en SQL Editor (tablas, RLS y bucket `product-images`).
3. En **Authentication → Providers → Email** habilita email/password. (Opcional: desactiva “Confirm email” si quieres entrar sin verificar correo).
4. En **Authentication → URL Configuration** agrega:
   - Site URL: `https://platafina.vercel.app`
   - Redirect URL: `https://platafina.vercel.app/login/auth/callback`
5. Copia `Project URL` y `anon public key` a `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `ADMIN_EMAIL` (tu correo; solo ese correo podrá usar el panel)

## Panel de administración

- URL: `/login` → entra al panel `/admin`.
- Funciones: crear/editar/eliminar productos, subir foto (Supabase Storage), precio CLP, stock, categoría, destacado/nuevo/activo.
- Seguridad: middleware protege `/admin`; además `ADMIN_EMAIL` restringe el acceso a tu cuenta. Las policies SQL limitan escritura a usuarios autenticados (puedes endurecerlas por email en `schema.sql`).

## Deploy gratis en Vercel

1. Repo GitHub: `devcarlosalarcon/platafina` (ya conectado).
2. Environment variables en Vercel (Settings → Environment variables):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (ej. `https://platafina.vercel.app`)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` (ej. `56912345678`)
   - `ADMIN_EMAIL` (tu correo admin)
3. Cada push a `main` publica automáticamente.

## Estructura

```
src/
  app/
    page.tsx                       # Home
    catalogo/page.tsx              # Catálogo con filtro por categoría y búsqueda
    producto/[slug]/page.tsx       # Ficha de producto + relacionados
    contacto/page.tsx              # Contacto / WhatsApp
    login/                         # Acceso admin (email/contraseña)
    admin/                         # Panel: resumen + CRUD productos + upload fotos
  components/                      # Header, Footer, ProductCard
  lib/data.ts                      # Lectura catálogo (Supabase + demo) + helpers CLP/WhatsApp
  lib/supabase/                    # Clientes Supabase (browser/server/middleware)
supabase/schema.sql                # Tablas, RLS, bucket y policies de storage
```
