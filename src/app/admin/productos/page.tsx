import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { deleteProduct } from "../actions";
import { formatCLP } from "@/lib/data";

export default async function AdminProductos({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: products, error } = await supabase
    .from("catalog_products")
    .select("id, name, slug, price, stock, is_active, featured, is_new, image_url, category:categories(name)")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Productos</h1>
          <p className="muted mt-1 text-sm">Crea, edita y publica joyas del catálogo.</p>
        </div>
        <Link href="/admin/productos/nuevo" className="btn btn-primary">+ Nuevo producto</Link>
      </div>

      {params.ok && <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">Guardado correctamente.</p>}
      {(params.error || error) && <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{params.error || error?.message}</p>}

      <div className="card mt-6 overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-[var(--surface-soft)] text-[var(--muted)]">
            <tr>
              <th className="px-4 py-3">Producto</th>
              <th className="px-4 py-3">Categoría</th>
              <th className="px-4 py-3">Precio</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {(products || []).map((p: any) => (
              <tr key={p.id} className="border-t border-[var(--line)]">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image_url || "/placeholder.svg"} alt="" className="h-12 w-12 rounded-lg border border-[var(--line)] object-cover" />
                    <div>
                      <div className="font-semibold">{p.name}</div>
                      <div className="muted text-xs">/{p.slug}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">{Array.isArray(p.category) ? p.category[0]?.name : p.category?.name || "—"}</td>
                <td className="px-4 py-3">{formatCLP(Number(p.price))}</td>
                <td className="px-4 py-3">{p.stock}</td>
                <td className="px-4 py-3">
                  <span className={`badge ${p.is_active ? "!bg-green-100 !text-green-800" : "!bg-gray-100 !text-gray-600"}`}>
                    {p.is_active ? "Activo" : "Oculto"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/productos/${p.id}`} className="btn btn-outline btn-sm">Editar</Link>
                    <form action={deleteProduct}>
                      <input type="hidden" name="id" value={p.id} />
                      <button className="btn btn-sm" style={{ color: "#b91c1c", border: "1px solid #fecaca", background: "#fef2f2" }} type="submit">Eliminar</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {!products?.length && (
              <tr><td className="px-4 py-10 text-center text-[var(--muted)]" colSpan={6}>No hay productos aún. Crea el primero.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
