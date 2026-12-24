import { requireUser } from "@/lib/session";
import { H, Panel, Empty } from "@/components/dash/ui";
import { RepForm, RuleForm } from "@/components/dash/Forms";
import { toggleRep, deleteRep, deleteRule } from "../actions";

export default async function Routing() {
  const { sb } = await requireUser();
  const [{ data: reps }, { data: rules }] = await Promise.all([sb.from("reps").select("*").order("created_at"), sb.from("rules").select("*, reps(name)").order("priority")]);
  return (<>
    <H sub="Rules run lowest priority number first. If none match, leads are shared by weight and current load.">Routing</H>
    <Panel title="Reps"><RepForm />
      {reps?.length ? <ul className="mt-5 divide-y divide-line">{reps.map((r) => <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-3"><span><b>{r.name}</b> <span className="text-muted">{r.email} · weight {r.weight}{r.territory ? ` · ${r.territory}` : ""}</span></span>
        <span className="flex gap-3 text-sm font-bold"><form action={toggleRep.bind(null, r.id, !r.active)}><button>{r.active ? "Pause" : "Resume"}</button></form><form action={deleteRep.bind(null, r.id)}><button className="text-red-600">Remove</button></form></span></li>)}</ul> : <div className="mt-5"><Empty>Add your first rep.</Empty></div>}
    </Panel>
    <Panel title="Rules">{reps?.length ? <RuleForm reps={reps} /> : <Empty>Add a rep before creating rules.</Empty>}
      {rules?.length ? <ul className="mt-5 divide-y divide-line">{rules.map((r) => <li key={r.id} className="flex justify-between gap-2 py-3"><span><b>#{r.priority} {r.name}</b> <span className="text-muted">if {r.field} {r.operator} “{r.value}” : assign to {r.reps?.name ?? "removed rep"}</span></span><form action={deleteRule.bind(null, r.id)}><button className="text-sm font-bold text-red-600">Delete</button></form></li>)}</ul> : null}
    </Panel>
  </>);
}
