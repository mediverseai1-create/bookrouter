import { requireUser } from "@/lib/session";
import { H, Panel, Stat } from "@/components/dash/ui";

export default async function Analytics() {
  const { sb } = await requireUser();
  const [{ data: leads }, { data: meetings }] = await Promise.all([sb.from("leads").select("status,score,source,assigned_rep_id,reps(name)"), sb.from("meetings").select("status")]);
  const L = leads ?? [], M = meetings ?? [];
  const q = L.filter((l) => l.status === "qualified" || l.status === "booked").length, held = M.filter((m) => m.status === "held").length;
  const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "0%");
  const stages = [["Leads", L.length], ["Qualified", q], ["Meetings scheduled", M.length], ["Meetings held", held]] as const;
  const max = Math.max(1, L.length);
  const by = (k: (l: (typeof L)[number]) => string) => Object.entries(L.reduce<Record<string, number>>((a, l) => { const n = k(l) || "unknown"; a[n] = (a[n] ?? 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);
  const src = by((l) => l.source ?? ""), rep = by((l) => (l.reps as unknown as { name: string } | null)?.name ?? "unassigned");
  const avg = L.length ? Math.round(L.reduce((s, l) => s + l.score, 0) / L.length) : 0;
  return (<><H sub="Computed from your own records.">Analytics</H>
    <div className="mb-6 grid gap-4 sm:grid-cols-3"><Stat label="Lead to meeting" value={pct(M.length, L.length)} /><Stat label="Meeting held rate" value={pct(held, M.length)} /><Stat label="Average score" value={avg} /></div>
    <Panel title="Funnel">{stages.map(([n, v]) => <div key={n} className="mb-3"><div className="mb-1 flex justify-between text-sm"><span>{n}</span><b>{v}</b></div><div className="h-3 rounded-full bg-alt"><div className="h-3 rounded-full bg-brand" style={{ width: `${(v / max) * 100}%` }} /></div></div>)}</Panel>
    <div className="grid gap-6 md:grid-cols-2">{[["By source", src], ["By rep", rep]].map(([t, rows]) => <Panel key={t as string} title={t as string}>{(rows as [string, number][]).length ? <ul>{(rows as [string, number][]).map(([k, v]) => <li key={k} className="flex justify-between py-1.5"><span>{k}</span><b>{v}</b></li>)}</ul> : <p className="text-muted">No data yet.</p>}</Panel>)}</div></>);
}
