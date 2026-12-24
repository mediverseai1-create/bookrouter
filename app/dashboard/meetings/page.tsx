import { requireUser } from "@/lib/session";
import { H, Panel, Empty } from "@/components/dash/ui";
import { setMeetingStatus } from "../actions";

export default async function Meetings() {
  const { sb } = await requireUser();
  const { data } = await sb.from("meetings").select("*, leads(name,company), reps(name)").order("starts_at", { ascending: false }).limit(100);
  return (<><H sub="Book from a lead; update the outcome afterward.">Meetings</H>
    <Panel title="All meetings">{data?.length ? <ul className="divide-y divide-line">{data.map((m) => (
      <li key={m.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><span><b>{m.leads?.name}</b> <span className="text-muted">with {m.reps?.name ?? "unassigned"} · {new Date(m.starts_at).toLocaleString("en-US", { timeZone: "UTC" })} UTC · {m.status}</span></span>
        {m.status === "scheduled" && <span className="flex gap-3 text-sm font-bold">{(["held", "no_show", "cancelled"] as const).map((s) => <form key={s} action={setMeetingStatus.bind(null, m.id, s)}><button className="capitalize">{s.replace("_", " ")}</button></form>)}</span>}</li>))}</ul> : <Empty>No meetings yet. Book one from the Leads page.</Empty>}</Panel></>);
}
