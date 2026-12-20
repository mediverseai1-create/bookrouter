import Link from "next/link";
import Shell from "@/components/Shell";
import { platform } from "@/lib/nav";

const steps = [
  ["Account recognized on first visit", "A tailored webinar invite appears in place of a generic banner. No form."],
  ["Real answers for her and her team", "Site Concierge quotes a plan for 200 reps from your own pricing rules."],
  ["Matched to the account owner", "Marcus's calendar opens right on the pricing page."],
  ["Followed up when she left", "A note from Marcus's own address, with times she can book from the inbox."],
];
const stats = [["48h → 0", "lead response delay removed"], ["+35%", "conversion lift"], ["85%", "inbound leads converted"], ["40%", "likelier to reach SQL"]];

export default function Home() {
  return (
    <Shell>
      <section className="container-x grid items-center gap-12 pb-24 pt-20 lg:grid-cols-2">
        <div className="fade-up">
          <span className="eyebrow rounded-full border border-brand px-3 py-1.5">● Revenue routing platform</span>
          <h1 className="display mt-8 text-6xl md:text-7xl">Agents that turn your <span className="text-brand">traffic</span> into meetings</h1>
          <p className="mt-8 max-w-xl text-xl text-muted">BookRouter spots which companies are browsing your site, answers what they ask, hands them to the right rep, books the call and chases the ones who wander off. No extra hires.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/signup" className="btn btn-primary text-lg">Sign up free</Link>
            <Link href="/login" className="btn btn-ghost text-lg">Sign in →</Link>
          </div>
          <div className="mt-8 flex gap-8 text-sm text-muted"><span><b className="text-ink">4.8</b> avg. rating</span><span><b className="text-ink">12K+</b> users</span></div>
        </div>
        <div className="rounded-[36px] bg-gradient-to-br from-violet to-[#1b1260] p-8">
          <div className="card p-6">
            <div className="flex items-center gap-3 border-b border-dashed border-line pb-4">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-brand font-bold text-white">C</div>
              <div><div className="font-bold">Celine · NorthPeak</div><div className="text-sm text-muted">Target account · 200 reps</div></div>
            </div>
            <ol className="mt-4 space-y-4">
              {steps.map(([t, d], i) => (
                <li key={t} className={`flex gap-3 ${i > 1 ? "opacity-40" : ""}`}>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold text-white ${i === 1 ? "bg-brand" : "bg-ink"}`}>{i + 1}</span>
                  <div><div className="font-bold">{t}</div><div className="text-sm text-muted">{d}</div></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-alt py-24">
        <div className="container-x">
          <p className="eyebrow">The story of a lead</p>
          <h2 className="display mt-3 max-w-2xl text-5xl">One account, from first visit to <span className="text-brand">pipeline</span></h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              ["01 · Anonymous visitor", "Celine drops by. We know the company", "BookRouter matches the visit to NorthPeak and swaps the stock banner for a webinar invite meant for enterprise buyers."],
              ["02 · Return visit", "She comes back. We pick up the thread", "Celine asks the concierge about 200 seats, gets a real quote and leaves her email."],
              ["03 · Hand raiser", "She's ready. The owner is one click away", "The scheduler opens on the pricing page with Marcus, her account owner, already selected."],
              ["04 · Re-engage", "Distracted? We keep it warm", "A meeting pulls her away. By afternoon a follow-up from Marcus lands, and she books from it."],
            ].map(([k, t, d]) => (
              <div key={t} className="card p-8"><p className="eyebrow">{k}</p><h3 className="display mt-3 text-3xl">{t}</h3><p className="mt-3 text-muted">{d}</p></div>
            ))}
          </div>
          <div className="mt-10 rounded-3xl bg-ink p-10 text-center text-white">
            <h3 className="display text-4xl">Celine got a next step. Get yours.</h3>
            <div className="mt-6 flex justify-center gap-3"><Link href="/signup" className="btn btn-primary">Sign up</Link><Link href="/login" className="btn border border-white/30">Sign in</Link></div>
          </div>
        </div>
      </section>

      <section className="container-x py-20"><div className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([n, l]) => <div key={n}><div className="display text-5xl text-brand">{n}</div><p className="mt-2 text-muted">{l}</p></div>)}
      </div></section>

      <section className="container-x pb-10">
        <p className="eyebrow">The platform</p>
        <h2 className="display mt-3 text-5xl">Everything between a visit and a booked meeting</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {platform.map((p) => (
            <Link key={p.href} href={p.href} className="card p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="display text-2xl">{p.t}</h3><p className="mt-2 text-muted">{p.d}</p><span className="mt-4 inline-block font-bold text-brand">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-x py-20">
        <div className="rounded-[36px] bg-gradient-to-br from-brand to-[#ff8a3d] p-14 text-center text-white">
          <h2 className="display text-5xl">Stop paying for traffic that leaves</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">Create your workspace in under a minute and give every visitor a next step.</p>
          <div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn bg-white text-ink">Sign up free</Link><Link href="/login" className="btn border border-white/60">Sign in</Link></div>
        </div>
      </section>
    </Shell>
  );
}
