export type Category = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description?: string | null;
  price: number;
  compare_at_price?: number | null;
  material: string;
  category?: Category | null;
  category_id?: string | null;
  image_url?: string | null;
  images?: string[];
  featured?: boolean;
  is_new?: boolean;
  stock?: number;
  created_at?: string;
};
