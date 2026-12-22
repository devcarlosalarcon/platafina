import Link from "next/link";
import { formatCLP, whatsappUrl } from "@/lib/data";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card group overflow-hidden transition-all duration-300 hover:shadow-md">
      <Link
        href={`/producto/${product.slug}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
        aria-label={`Ver ${product.name} — ${formatCLP(product.price)}`}
      >
        {/* Imagen - estilo Instagram: cuadrada, limpia */}
        <div className="relative aspect-square overflow-hidden bg-[var(--bg-soft)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image_url || "/placeholder.svg"}
            alt={product.name}
            className="product-img w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />

          {/* Badges superiores */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5" aria-hidden="true">
            {product.is_new && <span className="badge badge-new">Nuevo</span>}
            {product.featured && <span className="badge badge-featured">Destacado</span>}
          </div>

          {/* Stock bajo - esquina inferior */}
          {typeof product.stock === 'number' && product.stock > 0 && product.stock <= 5 && (
            <span className="absolute right-3 bottom-3 badge bg-white/95 backdrop-blur text-[var(--danger)]" aria-label={`Solo ${product.stock} disponibles`}>
              Solo {product.stock}
            </span>
          )}
        </div>

        {/* Info inferior */}
        <div className="p-4 pt-3 space-y-2">
          {/* Categoría */}
          <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
            {product.category?.name || "Plata 925"}
          </p>

          {/* Nombre */}
          <h3 className="font-semibold text-[var(--ink)] leading-snug line-clamp-1 group-hover:text-[var(--accent)] transition-colors">
            {product.name}
          </h3>

          {/* Descripción corta */}
          <p className="text-sm text-[var(--muted)] line-clamp-1">
            {product.short_description || product.material}
          </p>

          {/* Precio */}
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-lg font-bold text-[var(--ink)]">{formatCLP(product.price)}</span>
            {product.compare_at_price && product.compare_at_price > product.price && (
              <span className="text-sm line-through text-[var(--muted)]">{formatCLP(product.compare_at_price)}</span>
            )}
          </div>
        </div>
      </Link>

      {/* Botón WhatsApp - siempre visible en hover o mobile */}
      <div className="px-4 pb-4 pt-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 sm:opacity-100">
        <a
          href={whatsappUrl(product.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-sm w-full justify-center group-hover:shadow-md transition-shadow"
          aria-label={`Consultar ${product.name} por WhatsApp`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          </svg>
          <span>Consultar por WhatsApp</span>
        </a>
      </div>
    </article>
  );
}