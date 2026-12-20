import { requireUser, monthStart } from "@/lib/session";
import { plans } from "@/lib/plans";
import { H, Panel, Stat } from "@/components/dash/ui";

export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string; paid?: string }> }) {
  const { plan: want, paid } = await searchParams; const { sb, user, plan } = await requireUser();
  const [{ count: leads }, { count: ai }, { data: pay }] = await Promise.all([
    sb.from("leads").select("id", { count: "exact", head: true }).gte("created_at", monthStart()),
    sb.from("usage_events").select("id", { count: "exact", head: true }).eq("kind", "ai_qualify").gte("created_at", monthStart()),
    sb.from("payments").select("plan,amount_cents,created_at").order("created_at", { ascending: false }).limit(10),
  ]);
  return (<><H sub="Paid access turns on only after payment is confirmed by Stripe.">Billing</H>
    {paid && <p className="mb-6 rounded-xl bg-yellow-50 p-4 text-sm">Thanks. Your plan updates as soon as Stripe confirms the payment, usually within a minute. Refresh to check.</p>}
    <div className="mb-6 grid gap-4 sm:grid-cols-3"><Stat label="Current plan" value={plan.name} hint={`$${plan.price}/month`} /><Stat label="Leads this month" value={`${leads ?? 0}/${plan.leads}`} /><Stat label="AI this month" value={`${ai ?? 0}/${plan.ai}`} /></div>
    <Panel title="Plans"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{plans.map((p) => (
      <div key={p.id} className={`rounded-2xl border p-5 ${p.id === plan.id ? "border-brand" : want === p.id ? "border-violet" : "border-line"}`}>
        <h3 className="display text-2xl">{p.name}</h3><p className="display text-3xl">${p.price}<span className="text-sm text-muted">/mo</span></p>
        <ul className="my-3 text-sm text-muted">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
        {p.id === plan.id ? <p className="font-bold text-brand">Current plan</p> : p.link ? <a className="btn btn-primary w-full !py-2" href={`${p.link}?client_reference_id=${user.id}&prefilled_email=${encodeURIComponent(user.email ?? "")}`}>Upgrade to {p.name}</a> : null}
      </div>))}</div></Panel>
    <Panel title="Payment history">{pay?.length ? <ul className="divide-y divide-line">{pay.map((x, i) => <li key={i} className="flex justify-between py-2"><span>{x.plan}</span><span>${(x.amount_cents ?? 0) / 100} · {new Date(x.created_at).toLocaleDateString("en-US", { timeZone: "UTC" })}</span></li>)}</ul> : <p className="text-muted">No payments recorded.</p>}</Panel></>);
}
