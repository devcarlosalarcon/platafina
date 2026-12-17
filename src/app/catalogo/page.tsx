import Link from "next/link";
import { getCategories, getProducts } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export const revalidate = 60;

type Props = { searchParams: Promise<{ categoria?: string; q?: string }> };

export default async function Catalogo({ searchParams }: Props) {
  const params = await searchParams;
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({ category: params.categoria }),
  ]);

  const q = params.q?.trim().toLowerCase() || "";
  const filtered = q
    ? products.filter((p) => `${p.name} ${p.description} ${p.material}`.toLowerCase().includes(q))
    : products;

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-extrabold tracking-tight">Catálogo</h1>
      <p className="muted mt-2">Joyas de plata 925. Consulta disponibilidad y despacho por WhatsApp.</p>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <Link href="/catalogo" className={`badge ${!params.categoria ? "!bg-[var(--accent-strong)] !text-white" : ""}`}>Todas</Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/catalogo?categoria=${category.slug}`}
            className={`badge ${params.categoria === category.slug ? "!bg-[var(--accent-strong)] !text-white" : ""}`}
          >
            {category.name}
          </Link>
        ))}
      </div>

      {q && <p className="muted mt-4 text-sm">Resultados para “{params.q}”: {filtered.length}</p>}

      {filtered.length === 0 ? (
        <div className="card mt-8 p-10 text-center">
          <p className="muted">No encontramos productos con esos filtros.</p>
          <Link href="/catalogo" className="btn btn-outline btn-sm mt-4">Ver todo el catálogo</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </div>
  );
}
