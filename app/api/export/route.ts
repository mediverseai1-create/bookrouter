import { createClient, supabaseConfigured } from "@/lib/supabase/server";

const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""').replace(/^([=+\-@])/, "'$1")}"`;
export async function GET() {
  if (!supabaseConfigured()) return new Response("Temporarily unavailable", { status: 503 });
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  const { data } = await sb.from("leads").select("name,email,company,size,source,score,status,routed_by,created_at").order("created_at", { ascending: false });
  const cols = ["name", "email", "company", "size", "source", "score", "status", "routed_by", "created_at"];
  const csv = [cols.join(","), ...(data ?? []).map((r) => cols.map((c) => esc((r as Record<string, unknown>)[c])).join(","))].join("\n");
  return new Response(csv, { headers: { "Content-Type": "text/csv", "Content-Disposition": "attachment; filename=leads.csv" } });
}
