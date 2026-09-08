import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { siteConfig } from "@/lib/site";

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  const origin = new URL(request.url).origin || siteConfig.url;
  return NextResponse.redirect(new URL("/admin/login", origin), {
    status: 303,
  });
}
