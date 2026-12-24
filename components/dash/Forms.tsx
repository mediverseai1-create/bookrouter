"use client";
import { useActionState, useState, useTransition } from "react";
import { addLead, addRep, addRule, updateProfile, qualifyLead, deleteLead, bookMeeting, type Result } from "@/app/dashboard/actions";

const inp = "w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-brand";
type Act = (s: Result | null, fd: FormData) => Promise<Result>;

function Form({ action, children, submit }: { action: Act; children: React.ReactNode; submit: string }) {
  const [state, run, pending] = useActionState(action, null);
  return (
    <form action={run} className="grid gap-3 sm:grid-cols-2">
      {children}
      <div className="sm:col-span-2 flex items-center gap-3">
        <button disabled={pending} className="btn btn-primary !py-2 disabled:opacity-60">{pending ? "Saving..." : submit}</button>
        {state && <span role="status" className={`text-sm ${state.ok ? "text-green-700" : "text-red-600"}`}>{state.ok ? "Saved" : state.error}</span>}
      </div>
    </form>
  );
}

export const LeadForm = () => (
  <Form action={addLead} submit="Add and route lead">
    <input name="name" required placeholder="Name" className={inp} /><input name="email" type="email" required placeholder="Email" className={inp} />
    <input name="company" placeholder="Company" className={inp} /><input name="size" type="number" min={0} placeholder="Company size (people)" className={inp} />
    <input name="source" placeholder="Source (form, chat, referral)" className={inp} /><input name="message" placeholder="What did they ask?" className={inp} />
  </Form>
);
export const RepForm = () => (
  <Form action={addRep} submit="Add rep">
    <input name="name" required placeholder="Name" className={inp} /><input name="email" type="email" required placeholder="Email" className={inp} />
    <input name="territory" placeholder="Territory (optional)" className={inp} />
    <label className="text-sm text-muted">Weight (1-10)<input name="weight" type="number" min={1} max={10} defaultValue={1} className={inp} /></label>
  </Form>
);
export const RuleForm = ({ reps }: { reps: { id: string; name: string }[] }) => (
  <Form action={addRule} submit="Add rule">
    <input name="name" required placeholder="Rule name" className={inp} /><input name="priority" type="number" defaultValue={100} min={1} className={inp} />
    <select name="field" className={inp}><option value="size">Company size</option><option value="source">Source</option><option value="email_domain">Email domain</option><option value="company">Company</option></select>
    <select name="operator" className={inp}><option value="gte">at least</option><option value="lte">at most</option><option value="eq">equals</option><option value="contains">contains</option></select>
    <input name="value" required placeholder="Value" className={inp} />
    <select name="rep_id" required className={inp}><option value="">Assign to</option>{reps.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>
  </Form>
);
export const ProfileForm = ({ name, company }: { name: string; company: string }) => (
  <Form action={updateProfile} submit="Save profile">
    <input name="full_name" defaultValue={name} placeholder="Full name" className={inp} /><input name="company" defaultValue={company} placeholder="Company" className={inp} />
  </Form>
);

export function LeadActions({ id, hasAi }: { id: string; hasAi: boolean }) {
  const [pending, start] = useTransition();
  const [err, setErr] = useState<string | null>(null);
  const [when, setWhen] = useState("");
  const run = (fn: () => Promise<Result | void>) => start(async () => { const r = await fn(); setErr(r && !r.ok ? r.error ?? "Failed" : null); });
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <button disabled={pending} onClick={() => run(() => qualifyLead(id))} className="rounded-full bg-violet px-3 py-1.5 font-bold text-white disabled:opacity-50">{hasAi ? "Re-run AI" : "AI qualify"}</button>
      <input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} className="rounded-lg border border-line px-2 py-1" aria-label="Meeting time" />
      <button disabled={pending || !when} onClick={() => run(() => bookMeeting(id, when))} className="rounded-full bg-brand px-3 py-1.5 font-bold text-white disabled:opacity-50">Book</button>
      <button disabled={pending} onClick={() => confirm("Delete this lead?") && run(() => deleteLead(id))} className="font-bold text-red-600">Delete</button>
      {err && <span role="alert" className="w-full text-red-600">{err}</span>}
    </div>
  );
}
