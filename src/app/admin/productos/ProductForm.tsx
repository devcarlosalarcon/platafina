import Link from "next/link";
import { saveProduct } from "../actions";
import type { Category } from "@/lib/types";

type ProductData = {
  id?: string;
  name?: string;
  slug?: string;
  description?: string;
  short_description?: string | null;
  price?: number;
  compare_at_price?: number | null;
  material?: string;
  category_id?: string | null;
  image_url?: string | null;
  featured?: boolean;
  is_new?: boolean;
  is_active?: boolean;
  stock?: number;
};

export default function ProductForm({ product, categories, error }: { product?: ProductData; categories: Category[]; error?: string }) {
  return (
    <form action={saveProduct} className="card space-y-5 p-6">
      <input type="hidden" name="id" value={product?.id || ""} />
      <input type="hidden" name="existing_image_url" value={product?.image_url || ""} />
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Nombre *</label>
          <input name="name" defaultValue={product?.name || ""} required className="input" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Slug (URL)</label>
          <input name="slug" defaultValue={product?.slug || ""} className="input" placeholder="anillo-luna (auto si vacío)" />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Descripción corta</label>
        <input name="short_description" defaultValue={product?.short_description || ""} className="input" placeholder="Plata 925 · Acabado pulido" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Descripción</label>
        <textarea name="description" defaultValue={product?.description || ""} className="input min-h-28" />
      </div>

      <div className="grid gap-5 md:grid-cols-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Precio (CLP) *</label>
          <input name="price" type="number" min="0" step="1" defaultValue={product?.price ?? ""} required className="input" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Precio anterior</label>
          <input name="compare_at_price" type="number" min="0" step="1" defaultValue={product?.compare_at_price ?? ""} className="input" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Stock</label>
          <input name="stock" type="number" min="0" step="1" defaultValue={product?.stock ?? 0} className="input" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Material</label>
          <input name="material" defaultValue={product?.material || "Plata 925"} className="input" />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Categoría</label>
          <select name="category_id" defaultValue={product?.category_id || ""} className="input">
            <option value="">Sin categoría</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Foto del producto</label>
          <input name="image" type="file" accept="image/*" className="input" />
          {product?.image_url && (
            <div className="mt-2 flex items-center gap-3 text-xs text-[var(--muted)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.image_url} alt="" className="h-14 w-14 rounded-lg border object-cover" />
              <span>Se mantiene la actual si no subes otra.</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-6 border-t border-[var(--line)] pt-4 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" name="is_active" defaultChecked={product?.is_active ?? true} /> Activo (visible en tienda)</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="featured" defaultChecked={product?.featured ?? false} /> Destacado</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="is_new" defaultChecked={product?.is_new ?? false} /> Nuevo</label>
      </div>

      <div className="flex gap-3">
        <button type="submit" className="btn btn-primary">Guardar producto</button>
        <Link href="/admin/productos" className="btn btn-outline">Cancelar</Link>
      </div>
    </form>
  );
}
