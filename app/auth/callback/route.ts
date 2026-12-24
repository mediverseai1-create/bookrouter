import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { siteOrigin } from "@/lib/site";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const origin = siteOrigin(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";
  const safe = next.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/dashboard";
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}${safe}`);
    // The link was verified by Supabase but opened in another browser, so no session can be created here.
    return NextResponse.redirect(`${origin}/login?notice=${safe === "/reset-password" ? "reset" : "confirmed"}`);
  }
  return NextResponse.redirect(`${origin}/login?notice=expired`);
}
