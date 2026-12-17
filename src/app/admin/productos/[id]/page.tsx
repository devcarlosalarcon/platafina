import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProductForm from "../ProductForm";
import type { Category } from "@/lib/types";

export default async function EditarProducto({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const supabase = await createClient();
  const [{ data: product }, { data: categories }] = await Promise.all([
    supabase.from("catalog_products").select("*").eq("id", id).single(),
    supabase.from("catalog_categories").select("id, name, slug, description").order("name"),
  ]);
  if (!product) notFound();

  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-2xl font-extrabold tracking-tight">Editar producto</h1>
      <ProductForm product={product} categories={(categories as Category[]) || []} error={sp.error} />
    </div>
  );
}
