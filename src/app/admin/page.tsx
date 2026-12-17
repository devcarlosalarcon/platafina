import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminHome() {
  const supabase = await createClient();
  const [{ count: total }, { count: activos }, { count: categorias }] = await Promise.all([
    supabase.from("catalog_products").select("*", { count: "exact", head: true }),
    supabase.from("catalog_products").select("*", { count: "exact", head: true }).eq("is_active", true),
    supabase.from("catalog_categories").select("*", { count: "exact", head: true }),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-extrabold tracking-tight">Resumen</h1>
      <p className="muted mt-1 text-sm">Administra tu catálogo de joyas de plata 925.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <p className="muted text-sm">Productos</p>
          <p className="mt-1 text-3xl font-bold">{total ?? 0}</p>
        </div>
        <div className="card p-5">
          <p className="muted text-sm">Activos</p>
          <p className="mt-1 text-3xl font-bold">{activos ?? 0}</p>
        </div>
        <div className="card p-5">
          <p className="muted text-sm">Categorías</p>
          <p className="mt-1 text-3xl font-bold">{categorias ?? 0}</p>
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        <Link href="/admin/productos" className="btn btn-primary">Gestionar productos</Link>
        <Link href="/admin/productos/nuevo" className="btn btn-outline">Nuevo producto</Link>
      </div>
    </div>
  );
}
