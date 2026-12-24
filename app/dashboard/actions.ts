"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser, monthStart } from "@/lib/session";
import { routeLead, scoreLead, statusFromScore, type Rep, type Rule } from "@/lib/routing";
import { qualifyWithGemini } from "@/lib/ai";

export type Result = { ok: boolean; error?: string };

const leadSchema = z.object({
  name: z.string().trim().min(1).max(120), email: z.string().trim().email().max(200),
  company: z.string().trim().max(120).optional(), size: z.coerce.number().int().min(0).max(1000000).optional(),
  message: z.string().trim().max(2000).optional(), source: z.string().trim().max(60).optional(),
});

export async function addLead(_: Result | null, fd: FormData): Promise<Result> {
  const { sb, user, plan } = await requireUser();
  const p = leadSchema.safeParse(Object.fromEntries([...fd].map(([k, v]) => [k, v === "" ? undefined : v])));
  if (!p.success) return { ok: false, error: p.error.issues[0].message };
  const { count } = await sb.from("leads").select("id", { count: "exact", head: true }).gte("created_at", monthStart());
  if ((count ?? 0) >= plan.leads) return { ok: false, error: `Your ${plan.name} plan allows ${plan.leads} leads a month. Upgrade in Billing.` };
  const [{ data: reps }, { data: rules }, { data: assigned }] = await Promise.all([
    sb.from("reps").select("id,name,weight,active"), sb.from("rules").select("*"),
    sb.from("leads").select("assigned_rep_id").gte("created_at", monthStart()),
  ]);
  const load: Record<string, number> = {};
  (assigned ?? []).forEach((a) => { if (a.assigned_rep_id) load[a.assigned_rep_id] = (load[a.assigned_rep_id] ?? 0) + 1; });
  const l = p.data, score = scoreLead({ ...l, source: l.source ?? "manual" });
  const route = routeLead({ ...l, source: l.source ?? "manual" }, (rules ?? []) as Rule[], (reps ?? []) as Rep[], load);
  const { data: created, error } = await sb.from("leads").insert({ user_id: user.id, ...l, source: l.source ?? "manual", score, status: statusFromScore(score), assigned_rep_id: route.repId, routed_by: route.by }).select("id").single();
  if (error) return { ok: false, error: error.message };
  // AI analysis runs automatically. The lead is already saved, so a failure or plan limit is not an error here.
  if (created) await qualifyLead(created.id);
  revalidatePath("/dashboard", "layout"); return { ok: true };
}

export async function qualifyLead(leadId: string): Promise<Result> {
  const { sb, user, plan } = await requireUser();
  const { count } = await sb.from("usage_events").select("id", { count: "exact", head: true }).eq("kind", "ai_qualify").gte("created_at", monthStart());
  if ((count ?? 0) >= plan.ai) return { ok: false, error: `AI limit reached (${plan.ai}/month on ${plan.name}). Upgrade in Billing.` };
  const { data: lead } = await sb.from("leads").select("*, reps(name)").eq("id", leadId).single();
  if (!lead) return { ok: false, error: "Lead not found" };
  try {
    const q = await qualifyWithGemini({ name: lead.name, company: lead.company, size: lead.size, message: lead.message, source: lead.source, score: lead.score, assignedTo: lead.reps?.name });
    await sb.from("leads").update({ qualification: q }).eq("id", leadId);
    await sb.from("usage_events").insert({ user_id: user.id, kind: "ai_qualify" });
    revalidatePath("/dashboard/leads"); return { ok: true };
  } catch (e) { return { ok: false, error: e instanceof Error ? e.message : "AI request failed" }; }
}

export async function deleteLead(id: string) { const { sb } = await requireUser(); await sb.from("leads").delete().eq("id", id); revalidatePath("/dashboard", "layout"); }

export async function bookMeeting(leadId: string, when: string): Promise<Result> {
  const { sb, user } = await requireUser();
  const d = new Date(when); if (isNaN(+d) || d < new Date()) return { ok: false, error: "Choose a future date and time" };
  const { data: lead } = await sb.from("leads").select("assigned_rep_id").eq("id", leadId).single();
  if (!lead) return { ok: false, error: "Lead not found" };
  const { error } = await sb.from("meetings").insert({ user_id: user.id, lead_id: leadId, rep_id: lead.assigned_rep_id, starts_at: d.toISOString() });
  if (error) return { ok: false, error: error.message };
  await sb.from("leads").update({ status: "booked" }).eq("id", leadId);
  revalidatePath("/dashboard", "layout"); return { ok: true };
}

export async function setMeetingStatus(id: string, status: "held" | "no_show" | "cancelled") {
  const { sb } = await requireUser(); await sb.from("meetings").update({ status }).eq("id", id); revalidatePath("/dashboard", "layout");
}

const repSchema = z.object({ name: z.string().trim().min(1).max(80), email: z.string().trim().email(), territory: z.string().trim().max(80).optional(), weight: z.coerce.number().int().min(1).max(10) });
export async function addRep(_: Result | null, fd: FormData): Promise<Result> {
  const { sb, user, plan } = await requireUser();
  const p = repSchema.safeParse(Object.fromEntries([...fd].map(([k, v]) => [k, v === "" ? undefined : v])));
  if (!p.success) return { ok: false, error: p.error.issues[0].message };
  const { count } = await sb.from("reps").select("id", { count: "exact", head: true });
  const seats = parseInt(plan.seats); if ((count ?? 0) >= seats) return { ok: false, error: `${plan.name} includes ${seats} seats. Upgrade to add more.` };
  const { error } = await sb.from("reps").insert({ user_id: user.id, ...p.data }); if (error) return { ok: false, error: error.message };
  revalidatePath("/dashboard/routing"); return { ok: true };
}
export async function toggleRep(id: string, active: boolean) { const { sb } = await requireUser(); await sb.from("reps").update({ active }).eq("id", id); revalidatePath("/dashboard/routing"); }
export async function deleteRep(id: string) { const { sb } = await requireUser(); await sb.from("reps").delete().eq("id", id); revalidatePath("/dashboard/routing"); }

const ruleSchema = z.object({ name: z.string().trim().min(1).max(80), priority: z.coerce.number().int().min(1).max(999), field: z.enum(["size", "source", "email_domain", "company"]), operator: z.enum(["gte", "lte", "eq", "contains"]), value: z.string().trim().min(1).max(120), rep_id: z.string().uuid() });
export async function addRule(_: Result | null, fd: FormData): Promise<Result> {
  const { sb, user } = await requireUser();
  const p = ruleSchema.safeParse(Object.fromEntries(fd));
  if (!p.success) return { ok: false, error: p.error.issues[0].message };
  const { error } = await sb.from("rules").insert({ user_id: user.id, ...p.data }); if (error) return { ok: false, error: error.message };
  revalidatePath("/dashboard/routing"); return { ok: true };
}
export async function deleteRule(id: string) { const { sb } = await requireUser(); await sb.from("rules").delete().eq("id", id); revalidatePath("/dashboard/routing"); }

export async function updateProfile(_: Result | null, fd: FormData): Promise<Result> {
  const { sb, user } = await requireUser();
  const name = String(fd.get("full_name") ?? "").trim().slice(0, 120), company = String(fd.get("company") ?? "").trim().slice(0, 120);
  const { error } = await sb.from("profiles").update({ full_name: name, company }).eq("id", user.id);
  if (error) return { ok: false, error: error.message }; revalidatePath("/dashboard/settings"); return { ok: true };
}
