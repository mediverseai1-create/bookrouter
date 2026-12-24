import Link from "next/link";
import Shell from "@/components/Shell";
import Cta from "@/components/Cta";
import { platform } from "@/lib/nav";

const steps = [
  ["Scores the opportunity", "200 seat company, business domain, pricing question: 95 out of 100."],
  ["Assigns the owner", "The enterprise routing rule sends it to the right account executive."],
  ["Predicts fit", "AI rates the account a strong fit and explains why."],
  ["Recommends the move", "Next step, discovery questions and risks are ready before the call."],
];
const outcomes = [
  ["Revenue", "Put your best reps on the highest scoring demand first."],
  ["Speed", "Score and assign every lead the moment it enters the workspace."],
  ["Cost", "Cut manual research and triage with automatic AI analysis."],
  ["Risk", "Surface deal blockers early and record why every lead was routed."],
];

export default function Home() {
  return (
    <Shell>
      <section className="container-x grid items-center gap-12 pb-24 pt-20 lg:grid-cols-2">
        <div className="fade-up min-w-0">
          <span className="eyebrow inline-block rounded-full border border-brand px-3 py-1.5">AI-native revenue platform</span>
          <h1 className="display mt-8 text-5xl sm:text-6xl md:text-7xl">AI that decides where your next <span className="text-brand">revenue</span> goes</h1>
          <p className="mt-8 max-w-xl text-xl text-muted">BookRouter analyzes every inbound lead, predicts fit, assigns the right owner and prescribes the next move, so B2B teams win high intent buyers before momentum fades.</p>
          <div className="mt-9"><Cta /></div>
        </div>
        <div className="rounded-[36px] bg-gradient-to-br from-violet to-[#1b1260] p-4 sm:p-8">
          <div className="card p-5 sm:p-6">
            <p className="eyebrow !text-muted">Illustrative example</p>
            <div className="mt-2 border-b border-dashed border-line pb-4"><div className="font-bold">Celine, NorthPeak</div><div className="text-sm text-muted">Inbound lead: pricing for 200 seats</div></div>
            <ol className="mt-4 space-y-4">
              {steps.map(([t, d], i) => (
                <li key={t} className="flex gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-white">{i + 1}</span>
                  <div><div className="font-bold">{t}</div><div className="text-sm text-muted">{d}</div></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-alt py-24"><div className="container-x">
        <p className="eyebrow">Business outcomes</p>
        <h2 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">From raw demand to a decision your team can act on</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">{outcomes.map(([k, d]) => <div key={k} className="card p-8"><h3 className="display text-3xl">{k}</h3><p className="mt-3 text-muted">{d}</p></div>)}</div>
      </div></section>

      <section className="container-x py-24">
        <p className="eyebrow">The platform</p>
        <h2 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">One AI engine from first signal to booked meeting</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {platform.map((p) => (
            <Link key={p.href} href={p.href} className="card p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="display text-2xl">{p.t}</h3><p className="mt-2 text-muted">{p.d}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-x pb-4">
        <div className="rounded-[36px] bg-gradient-to-br from-brand to-[#ff8a3d] px-6 py-14 text-center text-white">
          <h2 className="display text-4xl sm:text-5xl">Stop letting pipeline wait in a queue</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">Give every lead an instant score, an owner and an AI informed next step.</p>
          <div className="mt-8 flex justify-center"><Cta dark /></div>
        </div>
      </section>
    </Shell>
  );
}
