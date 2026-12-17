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
      <section className="border-b border-[var(--line)] bg-gradient-to-b from-[var(--surface)] to-[var(--bg)]">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="badge">Plata 925 · Hecho en Chile</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
              Joyas de plata para todos los días
            </h1>
            <p className="muted mt-5 max-w-lg text-lg">
              Diseños limpios, materiales honestos y piezas hechas a mano. Encuentra tu próxima joya favorita y consúltanos directamente por WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/catalogo" className="btn btn-primary">Ver catálogo</Link>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Hacer una consulta</a>
            </div>
            <p className="muted mt-4 text-sm">Envío gratis sobre {formatCLP(50000)} a todo Chile continental.</p>
          </div>
          <div className="card overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/placeholder.svg" alt="Joyas de plata 925" className="aspect-square w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="container py-14">
        <h2 className="section-title">Comprar por categoría</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.id} href={`/catalogo?categoria=${category.slug}`} className="card p-5 transition hover:-translate-y-0.5">
              <span className="text-2xl text-[var(--accent)]">✦</span>
              <h3 className="mt-3 font-bold">{category.name}</h3>
              <p className="muted mt-1 text-sm">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="container py-6">
          <div className="flex items-end justify-between">
            <h2 className="section-title">Destacados</h2>
            <Link href="/catalogo" className="text-sm font-semibold hover:underline">Ver todo →</Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
      )}

      {active.length > 0 && (
        <section className="container py-14">
          <h2 className="section-title">Lo último del taller</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {active.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
      )}
    </>
  );
}
