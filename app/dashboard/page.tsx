import Link from "next/link";
import { requireUser, monthStart } from "@/lib/session";
import { H, Stat, Panel, Empty } from "@/components/dash/ui";

export default async function Overview() {
  const { sb, plan } = await requireUser();
  const [{ count: leads }, { count: booked }, { count: ai }, { data: recent }, { count: reps }] = await Promise.all([
    sb.from("leads").select("id", { count: "exact", head: true }).gte("created_at", monthStart()),
    sb.from("meetings").select("id", { count: "exact", head: true }).gte("created_at", monthStart()),
    sb.from("usage_events").select("id", { count: "exact", head: true }).eq("kind", "ai_qualify").gte("created_at", monthStart()),
    sb.from("leads").select("id,name,company,score,status,created_at").order("created_at", { ascending: false }).limit(5),
    sb.from("reps").select("id", { count: "exact", head: true }),
  ]);
  return (<>
    <H sub="This month at a glance.">Overview</H>
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Stat label="Leads" value={leads ?? 0} hint={`of ${plan.leads} on ${plan.name}`} /><Stat label="Meetings booked" value={booked ?? 0} />
      <Stat label="AI qualifications" value={ai ?? 0} hint={`of ${plan.ai}`} /><Stat label="Reps" value={reps ?? 0} hint={plan.seats} />
    </div>
    {!reps && <Panel title="Get started"><p className="text-muted">Add your reps and a routing rule, then add your first lead.</p><div className="mt-4 flex gap-3"><Link href="/dashboard/routing" className="btn btn-primary !py-2">Set up routing</Link><Link href="/dashboard/leads" className="btn btn-ghost border border-line !py-2">Add a lead</Link></div></Panel>}
    <Panel title="Recent leads">
      {recent?.length ? <ul className="divide-y divide-line">{recent.map((l) => <li key={l.id} className="flex justify-between py-3"><span><b>{l.name}</b> <span className="text-muted">{l.company}</span></span><span className="text-sm">{l.score} · {l.status}</span></li>)}</ul> : <Empty>No leads yet.</Empty>}
    </Panel>
  </>);
}
