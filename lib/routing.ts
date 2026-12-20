export type Rep = { id: string; name: string; weight: number; active: boolean };
export type Rule = { id: string; name: string; priority: number; field: string; operator: string; value: string; rep_id: string | null; active: boolean };
export type LeadInput = { size?: number | null; source?: string | null; email: string; company?: string | null; message?: string | null };

/** Deterministic lead score 0-100. AI never sets this number. */
export function scoreLead(l: LeadInput): number {
  let s = 10;
  const size = l.size ?? 0;
  if (size >= 200) s += 40; else if (size >= 50) s += 30; else if (size >= 10) s += 18; else if (size > 0) s += 8;
  const free = /@(gmail|yahoo|hotmail|outlook|proton)\./i.test(l.email);
  s += free ? 0 : 20;
  if (l.company) s += 5;
  const msg = (l.message ?? "").toLowerCase();
  if (/pricing|quote|demo|buy|trial|contract/.test(msg)) s += 20;
  if (/test|asdf|spam|http:\/\//.test(msg)) s -= 25;
  return Math.max(0, Math.min(100, s));
}
export const statusFromScore = (n: number) => (n >= 45 ? "qualified" : n < 20 ? "disqualified" : "new");

function matches(rule: Rule, l: LeadInput): boolean {
  const domain = l.email.split("@")[1]?.toLowerCase() ?? "";
  const actual: Record<string, string | number> = { size: l.size ?? 0, source: (l.source ?? "").toLowerCase(), email_domain: domain, company: (l.company ?? "").toLowerCase() };
  const a = actual[rule.field], v = rule.value.toLowerCase();
  switch (rule.operator) {
    case "gte": return Number(a) >= Number(v);
    case "lte": return Number(a) <= Number(v);
    case "eq": return String(a) === v;
    case "contains": return String(a).includes(v);
    default: return false;
  }
}

/** First matching active rule by priority wins; otherwise weighted fairness over current load. */
export function routeLead(l: LeadInput, rules: Rule[], reps: Rep[], load: Record<string, number>): { repId: string | null; by: string } {
  const active = new Map(reps.filter((r) => r.active).map((r) => [r.id, r]));
  for (const r of [...rules].filter((x) => x.active).sort((a, b) => a.priority - b.priority)) {
    if (r.rep_id && active.has(r.rep_id) && matches(r, l)) return { repId: r.rep_id, by: `Rule: ${r.name}` };
  }
  const pool = [...active.values()];
  if (!pool.length) return { repId: null, by: "No active reps" };
  pool.sort((a, b) => (load[a.id] ?? 0) / a.weight - (load[b.id] ?? 0) / b.weight);
  return { repId: pool[0].id, by: "Weighted round robin" };
}
