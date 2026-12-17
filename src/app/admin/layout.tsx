import Link from "next/link";
import { logout } from "@/app/login/actions";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured()) {
    return (
      <div className="container py-16">
        <h1 className="text-2xl font-bold">Panel de administración</h1>
        <p className="muted mt-3">Configura <code>NEXT_PUBLIC_SUPABASE_URL</code> y <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> en Vercel para habilitar el admin.</p>
      </div>
    );
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="min-h-[70vh] bg-[var(--bg)]">
      <div className="border-b border-[var(--line)] bg-[var(--surface)]">
        <div className="container flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-lg font-bold">Panel Platafina</Link>
            <Link href="/admin/productos" className="muted text-sm hover:text-[var(--ink)]">Productos</Link>
            <Link href="/admin/productos/nuevo" className="muted text-sm hover:text-[var(--ink)]">+ Nuevo</Link>
            <Link href="/" className="muted text-sm hover:text-[var(--ink)]" target="_blank">Ver sitio</Link>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="muted">{user?.email}</span>
            <form action={logout}>
              <button className="btn btn-outline btn-sm" type="submit">Salir</button>
            </form>
          </div>
        </div>
      </div>
      <div className="container py-8">{children}</div>
    </div>
  );
}
