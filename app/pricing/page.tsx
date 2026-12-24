import Link from "next/link";
import Shell from "@/components/Shell";
import { Check } from "@/components/Icons";
import { plans } from "@/lib/plans";

export const metadata = { title: "Pricing | BookRouter" };
export default function Pricing() {
  return (
    <Shell><section className="container-x py-20 text-center">
      <h1 className="display text-4xl sm:text-6xl">Priced to return more pipeline than it costs</h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">Every plan includes AI analysis, automated routing, meetings and analytics. Plans scale by volume and seats.</p>
      <div className="mt-14 grid overflow-hidden rounded-3xl border border-line bg-white text-left md:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <div key={p.id} className={`flex flex-col border-t-4 p-8 ${p.popular ? "border-brand" : "border-violet"}`}>
            <p className="eyebrow h-5">{p.popular ? "Most popular" : ""}</p>
            <h2 className="display mt-1 text-3xl">{p.name}</h2><p className="mt-2 min-h-[4.5rem] text-muted">{p.blurb}</p>
            <div className="mt-6"><span className="display text-5xl">${p.price}</span><span className="text-muted"> /month</span></div>
            <ul className="mb-8 mt-5 space-y-2 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check />{f}</li>)}</ul>
            <Link href={p.link ? `/signup?plan=${p.id}` : "/signup"} className="btn btn-primary mt-auto w-full">Sign up</Link>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">Already have an account? <Link className="font-bold text-brand" href="/login">Sign in</Link>.</p>
    </section></Shell>
  );
}
