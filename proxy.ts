import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  let response = NextResponse.next({ request });
  if (!url || !key) return response; // dashboard shows a setup notice
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;
  if (!user && path.startsWith("/dashboard")) {
    const r = request.nextUrl.clone(); r.pathname = "/login"; r.search = ""; return NextResponse.redirect(r);
  }
  if (user && (path === "/login" || path === "/signup")) {
    const r = request.nextUrl.clone(); r.pathname = "/dashboard"; r.search = ""; return NextResponse.redirect(r);
  }
  return response;
}
export const config = { matcher: ["/dashboard/:path*", "/login", "/signup"] };
