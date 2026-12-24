import { createHmac, timingSafeEqual } from "crypto";
import { createAdminClient } from "@/lib/supabase/server";

const priceToPlan: Record<number, string> = { 4700: "starter", 5700: "growth", 9700: "scale" };

function verify(body: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts.t, sig = parts.v1; if (!t || !sig) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${body}`).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Paid access is activated only from a signature-verified Stripe checkout.session.completed event. */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new Response("Webhook not configured", { status: 503 });
  const body = await req.text();
  if (!verify(body, req.headers.get("stripe-signature"), secret)) return new Response("Bad signature", { status: 400 });
  const event = JSON.parse(body);
  if (event.type !== "checkout.session.completed") return Response.json({ received: true });
  const s = event.data.object;
  if (s.payment_status !== "paid") return Response.json({ received: true });
  const plan = priceToPlan[s.amount_total as number];
  if (!plan) return new Response("Unknown amount", { status: 422 });
  const admin = createAdminClient();
  let userId: string | null = s.client_reference_id ?? null;
  const email: string | undefined = s.customer_details?.email ?? s.customer_email;
  if (!userId && email) { const { data } = await admin.from("profiles").select("id").eq("email", email.toLowerCase()).maybeSingle(); userId = data?.id ?? null; }
  await admin.from("payments").upsert({ user_id: userId, email, plan, amount_cents: s.amount_total, stripe_session_id: s.id }, { onConflict: "stripe_session_id" });
  if (userId) await admin.from("subscriptions").upsert({ user_id: userId, plan, status: "active", stripe_session_id: s.id, updated_at: new Date().toISOString() });
  return Response.json({ received: true, activated: !!userId });
}
