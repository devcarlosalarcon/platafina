import Link from "next/link";
import { getCategories, getProducts, whatsappUrl, formatCLP } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export const revalidate = 60;

export default async function Home() {
  const [categories, featured, active] = await Promise.all([
    getCategories(),
    getProducts({ featured: true, limit: 4 }),
    getProducts({ limit: 8 }),
  ]);

  return (
    <>
      {/* HERO - estilo limpio, tipografía display */}
      <section className="hero-gradient border-b border-[var(--line)]">
        <div className="container grid items-center gap-12 py-20 md:grid-cols-2 md:py-28 lg:gap-16">
          <div className="max-w-xl animate-fade-up">
            <span className="badge mb-3" style={{ fontFamily: 'var(--font-ui)' }}>Plata 925 · Hecho en Chile 🇨🇱</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              Joyas de plata para todos los días ✨
            </h1>
            <p className="mt-6 text-lg text-[var(--ink-soft)] leading-relaxed max-w-lg">
              Diseños limpios, materiales honestos y piezas hechas a mano. Encuentra tu próxima joya favorita y consúltanos directo por WhatsApp.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/catalogo" className="btn btn-primary btn-lg">Ver catálogo completo</Link>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
                <span>Consultar por WhatsApp</span>
              </a>
            </div>
            <p className="mt-5 text-sm text-[var(--muted)]">Envío gratis sobre {formatCLP(50000)} a todo Chile continental 📦</p>
          </div>

          {/* Imagen hero - placeholder elegante */}
          <div className="relative aspect-square max-w-md mx-auto lg:max-w-lg animate-fade-up" style={{ animationDelay: '150ms' }}>
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--accent-soft)] to-[var(--bg-soft)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/placeholder.svg"
                alt="Joyas de plata 925 Platafina"
                className="w-full h-full object-cover opacity-80"
              />
              {/* Overlay decorativo sutil */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent)]/10 via-transparent to-transparent" />
            </div>
            {/* Elementos flotantes decorativos */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-[var(--accent)]/10 blur-2xl" aria-hidden="true" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-[var(--accent-strong)]/10 blur-2xl" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* CATEGORÍAS - grid estilo Instagram */}
      <section className="container py-16 lg:py-24">
        <div className="flex items-center justify-between mb-10">
          <h2 className="section-title">Comprar por categoría</h2>
          <Link href="/catalogo" className="text-sm font-semibold text-[var(--accent)] hover:underline">Ver todas →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/catalogo?categoria=${category.slug}`}
              className="card group p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-[var(--accent)]"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl" aria-hidden="true">✦</span>
                <span className="badge group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">{category.name}</span>
              </div>
              <h3 className="font-semibold text-lg text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">{category.name}</h3>
              <p className="mt-2 text-sm text-[var(--muted)] line-clamp-2">{category.description}</p>
              <span className="inline-block mt-4 text-sm font-medium text-[var(--accent)] group-hover:underline">Ver joyas →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* DESTACADOS */}
      {featured.length > 0 && (
        <section className="container py-6 lg:py-12">
          <div className="flex items-center justify-between mb-10">
            <h2 className="section-title">Destacados ✨</h2>
            <Link href="/catalogo" className="text-sm font-semibold text-[var(--accent)] hover:underline">Ver todo →</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
      )}

      {/* LO ÚLTIMO DEL TALLER */}
      {active.length > 0 && (
        <section className="container py-16 lg:py-24 bg-[var(--bg-soft)]">
          <div className="flex items-center justify-between mb-12">
            <h2 className="section-title">Lo último del taller 🆕</h2>
            <Link href="/catalogo" className="text-sm font-semibold text-[var(--accent)] hover:underline">Ver todo →</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {active.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
      )}

      {/* CTA FINAL - estilo Instagram bio */}
      <section className="container py-16 lg:py-24 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-wider text-[var(--accent)] mb-3">Síguenos en Instagram</p>
          <h3 className="section-title mb-4" style={{ fontFamily: 'var(--font-display)' }}>@joyas.sqp</h3>
          <p className="text-[var(--muted)] mb-8 max-w-md mx-auto">
            Descubre disponibilidad en tiempo real, joyas en video y testimonios de clientas. ¡Te esperamos!
          </p>
          <a
            href="https://instagram.com/joyas.sqp"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg inline-flex items-center gap-3"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            <span>Seguir en Instagram</span>
          </a>
        </div>
      </section>
    </>
  );
}