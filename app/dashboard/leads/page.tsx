import Link from "next/link";
import { requireUser } from "@/lib/session";
import { H, Panel, Empty } from "@/components/dash/ui";
import { LeadForm, LeadActions } from "@/components/dash/Forms";

export default async function Leads({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const { q, status } = await searchParams; const { sb } = await requireUser();
  let query = sb.from("leads").select("*, reps(name)").order("created_at", { ascending: false }).limit(100);
  if (status) query = query.eq("status", status);
  if (q) { const s = q.replace(/[%,()]/g, ""); query = query.or(`name.ilike.%${s}%,email.ilike.%${s}%,company.ilike.%${s}%`); }
  const { data: leads } = await query;
  return (<>
    <H sub="Add leads manually here; each one is scored by rules and routed instantly.">Leads</H>
    <Panel title="New lead"><LeadForm /></Panel>
    <Panel title="All leads">
      <form className="mb-4 flex flex-wrap gap-2"><input name="q" defaultValue={q} placeholder="Search name, email, company" className="rounded-xl border border-line px-3 py-2 text-sm" />
        <select name="status" defaultValue={status ?? ""} className="rounded-xl border border-line px-3 py-2 text-sm"><option value="">All statuses</option>{["new", "qualified", "disqualified", "booked"].map((s) => <option key={s}>{s}</option>)}</select>
        <button className="btn btn-primary !py-2">Filter</button><a href="/api/export" className="btn btn-ghost border border-line !py-2">Export CSV</a></form>
      {leads?.length ? <ul className="divide-y divide-line">{leads.map((l) => (
        <li key={l.id} className="py-4">
          <div className="flex flex-wrap justify-between gap-2"><div><b>{l.name}</b> <span className="text-muted">{l.email} , {l.company ?? "No company"}{l.size ? ` , ${l.size} people` : ""}</span></div>
            <div className="text-sm"><b>{l.score}</b>/100 , {l.status} , {l.reps?.name ? `Owner: ${l.reps.name}` : "unassigned"}</div></div>
          {l.routed_by && <p className="text-xs text-muted">Routed by: {l.routed_by}</p>}
          {l.message && <p className="mt-1 text-sm text-muted">“{l.message}”</p>}
          {l.qualification && <div className="mt-2 rounded-xl bg-alt p-3 text-sm"><p><b>AI view ({l.qualification.fit}):</b> {l.qualification.summary}</p><p className="mt-1"><b>Next step:</b> {l.qualification.nextStep}</p></div>}
          <div className="mt-3"><LeadActions id={l.id} hasAi={!!l.qualification} /></div>
        </li>))}</ul> : <Empty>No leads match. <Link className="font-bold text-brand" href="/dashboard/leads">Reset</Link></Empty>}
    </Panel>
  </>);
}
