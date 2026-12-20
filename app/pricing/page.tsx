import Link from "next/link";
import Shell from "@/components/Shell";
import { plans } from "@/lib/plans";

export const metadata = { title: "Pricing | BookRouter" };
export default function Pricing() {
  return (
    <Shell><section className="container-x py-20 text-center">
      <h1 className="display text-6xl">More meetings from the traffic you already have.</h1>
      <p className="eyebrow mt-6">One platform, more agents as you grow</p>
      <div className="mt-14 grid gap-0 overflow-hidden rounded-3xl border border-line bg-white text-left md:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <div key={p.id} className={`relative border-t-4 p-8 ${p.popular ? "border-brand" : "border-violet"}`}>
            {p.popular && <span className="eyebrow absolute right-6 top-4 rounded bg-brand px-2 py-1 !text-white">Most popular</span>}
            <h2 className="display text-3xl">{p.name}</h2><p className="mt-2 min-h-12 text-muted">{p.blurb}</p>
            <div className="mt-6"><span className="display text-5xl">${p.price}</span><span className="text-muted"> /month</span></div>
            <p className="text-sm text-muted">{p.seats}</p>
            <ul className="mt-5 space-y-2 text-sm">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            <Link href={p.link ? `/signup?plan=${p.id}` : "/signup"} className="btn btn-primary mt-8 w-full">{p.link ? `Sign up for ${p.name}` : "Sign up free"}</Link>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">Need 250+ seats? <Link className="font-bold text-brand" href="/enterprise">See Enterprise</Link>. Already have an account? <Link className="font-bold text-brand" href="/login">Sign in</Link>.</p>
    </section></Shell>
  );
}
