import { NextResponse } from "next/server";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  return NextResponse.json({
    hasUrl: !!url,
    hasKey: !!key,
    urlPrefix: url?.substring(0, 30),
    keyPrefix: key?.substring(0, 30),
    keyType: key?.startsWith("sb_publishable_") ? "publishable" : key?.startsWith("eyJ") ? "legacy" : "unknown",
  });
}
