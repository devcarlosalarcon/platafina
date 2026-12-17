import Link from "next/link";
import { formatCLP, whatsappUrl } from "@/lib/data";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card group overflow-hidden">
      <Link href={`/producto/${product.slug}`} className="block" aria-label={`Ver ${product.name}`}>
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image_url || "/placeholder.svg"} alt={product.name} className="product-img transition-transform duration-300 group-hover:scale-105" />
          <div className="absolute left-3 top-3 flex gap-1">
            {product.is_new && <span className="badge">Nuevo</span>}
            {product.featured && <span className="badge">Destacado</span>}
          </div>
        </div>
        <div className="p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{product.category?.name || "Plata 925"}</p>
          <h3 className="mt-1 font-semibold leading-tight">{product.name}</h3>
          <p className="muted mt-1 text-sm">{product.short_description || product.material}</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="font-bold">{formatCLP(product.price)}</span>
            {product.compare_at_price && product.compare_at_price > product.price && (
              <span className="muted text-sm line-through">{formatCLP(product.compare_at_price)}</span>
            )}
          </div>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <a href={whatsappUrl(product.name)} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm w-full">
          Consultar por WhatsApp
        </a>
      </div>
    </article>
  );
}
