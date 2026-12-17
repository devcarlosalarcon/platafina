import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  if (!url || !key) {
    return NextResponse.json({ error: "Missing env vars", hasUrl: !!url, hasKey: !!key });
  }
  
  const supabase = createClient(url, key);
  
  // Test query
  const { data, error, count } = await supabase
    .from("catalog_products")
    .select("id, name, slug, is_active", { count: "exact" })
    .eq("is_active", true);
  
  return NextResponse.json({
    hasUrl: !!url,
    hasKey: !!key,
    urlPrefix: url.substring(0, 30),
    keyPrefix: key.substring(0, 30),
    keyType: key.startsWith("sb_publishable_") ? "publishable" : key.startsWith("eyJ") ? "legacy" : "unknown",
    queryResult: { data, error: error?.message, count },
  });
}
