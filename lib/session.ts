import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { planById } from "@/lib/plans";

export async function requireUser() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { data: sub } = await sb.from("subscriptions").select("plan,status").eq("user_id", user.id).maybeSingle();
  const plan = planById(sub?.status === "active" ? sub?.plan ?? "free" : "free");
  return { sb, user, plan };
}
export const monthStart = () => { const d = new Date(); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString(); };
