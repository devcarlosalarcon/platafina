"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

async function uploadImage(file: File, slug: string) {
  const supabase = await createClient();
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `products/${slug}-${Date.now()}.${ext}`;
  const { error } = await supabase.storage.from("product-images").upload(path, file, { upsert: true });
  if (error) throw new Error(`Error subiendo imagen: ${error.message}`);
  const { data } = supabase.storage.from("product-images").getPublicUrl(path);
  return data.publicUrl;
}

function parseBool(value: FormDataEntryValue | null) {
  return value === "on" || value === "true";
}

export async function saveProduct(formData: FormData) {
  const supabase = await createClient();
  const id = String(formData.get("id") || "");
  const name = String(formData.get("name") || "").trim();
  const slugInput = String(formData.get("slug") || "").trim();
  const slug = slugify(slugInput || name);
  const imageFile = formData.get("image") as File | null;
  const existingImage = String(formData.get("existing_image_url") || "");

  let image_url = existingImage || null;
  if (imageFile && imageFile.size > 0) {
    image_url = await uploadImage(imageFile, slug);
  }

  const payload = {
    name,
    slug,
    description: String(formData.get("description") || ""),
    short_description: String(formData.get("short_description") || "") || null,
    price: Number(formData.get("price") || 0),
    compare_at_price: formData.get("compare_at_price") ? Number(formData.get("compare_at_price")) : null,
    material: String(formData.get("material") || "Plata 925"),
    category_id: String(formData.get("category_id") || "") || null,
    image_url,
    featured: parseBool(formData.get("featured")),
    is_new: parseBool(formData.get("is_new")),
    is_active: parseBool(formData.get("is_active")),
    stock: Number(formData.get("stock") || 0),
  };

  const { error } = id
    ? await supabase.from("catalog_products").update(payload).eq("id", id)
    : await supabase.from("catalog_products").insert(payload);

  if (error) {
    redirect(`/admin/productos${id ? "/" + id : "/nuevo"}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/");
  revalidatePath("/catalogo");
  revalidatePath(`/producto/${slug}`);
  revalidatePath("/admin/productos");
  redirect("/admin/productos?ok=1");
}

export async function deleteProduct(formData: FormData) {
  const supabase = await createClient();
  const id = String(formData.get("id") || "");
  const { error } = await supabase.from("catalog_products").delete().eq("id", id);
  if (error) redirect(`/admin/productos?error=${encodeURIComponent(error.message)}`);
  revalidatePath("/");
  revalidatePath("/catalogo");
  revalidatePath("/admin/productos");
  redirect("/admin/productos?ok=deleted");
}
