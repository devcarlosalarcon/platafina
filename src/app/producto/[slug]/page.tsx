import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts, formatCLP, whatsappUrl } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Producto({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = (await getProducts({ category: product.category?.slug })).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="container py-12">
      <nav className="muted mb-6 text-sm">
        <Link href="/catalogo" className="hover:underline">Catálogo</Link>
        <span className="mx-2">/</span>
        <span>{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="card overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image_url || "/placeholder.svg"} alt={product.name} className="aspect-square w-full object-cover" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{product.category?.name || "Plata 925"}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-bold">{formatCLP(product.price)}</span>
            {product.compare_at_price && product.compare_at_price > product.price && (
              <span className="muted text-lg line-through">{formatCLP(product.compare_at_price)}</span>
            )}
          </div>
          <p className="muted mt-5 leading-relaxed">{product.description || product.short_description}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-6 text-sm">
            <div><dt className="muted">Material</dt><dd className="font-semibold">{product.material}</dd></div>
            <div><dt className="muted">Disponibilidad</dt><dd className="font-semibold">{product.stock && product.stock > 0 ? `${product.stock} unidades` : "Consultar"}</dd></div>
          </dl>
          <a href={whatsappUrl(product.name)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 w-full md:w-auto">
            Consultar disponibilidad por WhatsApp
          </a>
          <p className="muted mt-3 text-xs">Respondemos rápido. Envíos a todo Chile continental.</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="section-title">También te puede gustar</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      )}
    </div>
  );
}
