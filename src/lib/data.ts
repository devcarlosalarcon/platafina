import { createClient } from "@supabase/supabase-js";
import type { Category, Product } from "./types";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase =
  url && key && !url.includes("tu-proyecto")
    ? createClient(url, key)
    : null;

type DbProduct = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  short_description: string | null;
  price: number;
  compare_at_price: number | null;
  material: string | null;
  image_url: string | null;
  featured: boolean | null;
  is_new: boolean | null;
  stock: number | null;
  created_at: string;
  category: Category | Category[] | null;
};

function normalizeCategory(raw: DbProduct["category"]): Category | null {
  if (!raw) return null;
  return Array.isArray(raw) ? raw[0] ?? null : raw;
}

function normalizeProduct(row: DbProduct): Product {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
    short_description: row.short_description,
    price: Number(row.price),
    compare_at_price: row.compare_at_price ? Number(row.compare_at_price) : null,
    material: row.material ?? "Plata 925",
    image_url: row.image_url,
    images: row.image_url ? [row.image_url] : [],
    category: normalizeCategory(row.category),
    featured: Boolean(row.featured),
    is_new: Boolean(row.is_new),
    stock: row.stock ?? 0,
    created_at: row.created_at,
  };
}

/** Datos de ejemplo mientras no conectas Supabase. */
const demoCategories: Category[] = [
  { id: "1", name: "Anillos", slug: "anillos", description: "Diseños que acompañan cada momento." },
  { id: "2", name: "Collares", slug: "collares", description: "Piezas para llevar cerca del corazón." },
  { id: "3", name: "Aretes", slug: "aretes", description: "Detalles que iluminan tu rostro." },
  { id: "4", name: "Pulseras", slug: "pulseras", description: "Elegancia en cada movimiento." },
];

function demoImg(label: string) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800'><rect width='800' height='800' fill='%23e2e8f0'/><circle cx='400' cy='400' r='220' fill='none' stroke='%2394a3b8' stroke-width='26'/><text x='400' y='700' text-anchor='middle' font-family='sans-serif' font-size='34' fill='%23475569'>${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const demoProducts: Product[] = [
  {
    id: "p1", name: "Anillo Aurea", slug: "anillo-aurea", description: "Anillo de plata 925 con acabado pulido y líneas limpias. Una pieza versátil para uso diario.",
    short_description: "Plata 925 · Acabado pulido", price: 18990, compare_at_price: 22990, material: "Plata 925", category: demoCategories[0], image_url: demoImg("Anillo Aureo"), images: [demoImg("Anillo Aureo")], featured: true, is_new: true, stock: 5,
  },
  {
    id: "p2", name: "Collar Luna", slug: "collar-luna", description: "Cadena delicada con dije luna en plata 925. Minimalista y perfecta para regalar.",
    short_description: "Plata 925 · Dije luna", price: 24990, material: "Plata 925", category: demoCategories[1], image_url: demoImg("Collar Luna"), images: [demoImg("Collar Luna")], featured: true, stock: 8,
  },
  {
    id: "p3", name: "Aretes Sol", slug: "aretes-sol", description: "Aretes circulares planos, ligeros y cómodos. Un clásico contemporáneo.",
    short_description: "Plata 925 · Aretes circulares", price: 15990, material: "Plata 925", category: demoCategories[2], image_url: demoImg("Aretes Sol"), images: [demoImg("Aretes Sol")], featured: true, is_new: true, stock: 12,
  },
  {
    id: "p4", name: "Pulsera Aura", slug: "pulsera-aura", description: "Pulsera de eslabones finos con cierre ajustable. Diseñada para combinar con todo.",
    short_description: "Plata 925 · Ajustable", price: 21990, material: "Plata 925", category: demoCategories[3], image_url: demoImg("Pulsera Aura"), images: [demoImg("Pulsera Aura")], featured: false, stock: 4,
  },
  {
    id: "p5", name: "Anillo Senda", slug: "anillo-senda", description: "Anillo de banda ancha con textura mate. Una pieza de carácter y presencia.",
    short_description: "Plata 925 · Acabado mate", price: 27990, material: "Plata 925", category: demoCategories[0], image_url: demoImg("Anillo Senda"), images: [demoImg("Anillo Senda")], featured: false, stock: 3,
  },
  {
    id: "p6", name: "Collar Norte", slug: "collar-norte", description: "Cadena larga de líneas simples, ideal para capas o llevar sola.",
    short_description: "Plata 925 · Cadena larga", price: 19990, material: "Plata 925", category: demoCategories[1], image_url: demoImg("Collar Norte"), images: [demoImg("Collar Norte")], featured: false, is_new: true, stock: 10,
  },
];

export async function getCategories(): Promise<Category[]> {
  if (!supabase) return demoCategories;
  const { data, error } = await supabase.from("catalog_categories").select("id, name, slug, description").order("name");
  if (error || !data?.length) return demoCategories;
  return data as Category[];
}

export async function getProducts(options: { category?: string; featured?: boolean; limit?: number } = {}): Promise<Product[]> {
  if (!supabase) {
    let list = demoProducts;
    if (options.category) list = list.filter((p) => p.category?.slug === options.category);
    if (options.featured) list = list.filter((p) => p.featured);
    return options.limit ? list.slice(0, options.limit) : list;
  }

  let query = supabase
    .from("catalog_products")
    .select("id, name, slug, description, short_description, price, compare_at_price, material, image_url, featured, is_new, stock, created_at, category:catalog_categories(id, name, slug, description)")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (options.category) {
    const { data: cat } = await supabase.from("catalog_categories").select("id").eq("slug", options.category).single();
    if (cat) query = query.eq("category_id", cat.id);
    else return [];
  }
  if (options.featured) query = query.eq("featured", true);
  if (options.limit) query = query.limit(options.limit);

  const { data, error } = await query;
  if (error || !data) return [];
  return (data as unknown as DbProduct[]).map(normalizeProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!supabase) return demoProducts.find((p) => p.slug === slug) ?? null;
  const { data, error } = await supabase
    .from("catalog_products")
    .select("id, name, slug, description, short_description, price, compare_at_price, material, image_url, featured, is_new, stock, created_at, category:catalog_categories(id, name, slug, description)")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();
  if (error || !data) return null;
  return normalizeProduct(data as unknown as DbProduct);
}

export function formatCLP(value: number): string {
  return new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(value);
}

export function whatsappUrl(productName?: string): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "56912345678";
  const message = productName
    ? `Hola Platafina, quiero consultar por ${productName}. ¿Está disponible?`
    : "Hola Platafina, quiero hacer una consulta.";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
