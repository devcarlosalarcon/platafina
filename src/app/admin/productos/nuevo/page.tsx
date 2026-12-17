import { createClient } from "@/lib/supabase/server";
import ProductForm from "../ProductForm";
import type { Category } from "@/lib/types";

export default async function NuevoProducto({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.from("catalog_categories").select("id, name, slug, description").order("name");
  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-2xl font-extrabold tracking-tight">Nuevo producto</h1>
      <ProductForm categories={(data as Category[]) || []} error={params.error} />
    </div>
  );
}
