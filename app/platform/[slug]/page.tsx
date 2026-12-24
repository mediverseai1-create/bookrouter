import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import Cta from "@/components/Cta";
import { platformPages } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return platformPages.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const f = platformPages.find((p) => p.slug === slug); return { title: f ? `${f.name} | BookRouter` : "BookRouter" };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const f = platformPages.find((p) => p.slug === slug); if (!f) notFound();
  return (
    <Shell>
      <section className="container-x pb-16 pt-20">
        <p className="eyebrow">{f.name}</p>
        <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl">{f.tagline}</h1>
        <p className="mt-6 max-w-2xl text-xl text-muted">{f.intro}</p>
        <div className="mt-8"><Cta /></div>
      </section>
      <section className="bg-alt py-16"><div className="container-x">
        <ol className="flex flex-wrap gap-3">{f.flow.map((s, i) => <li key={s} className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-white">{i + 1}. {s}</li>)}</ol>
        <div className="mt-10 grid gap-5 md:grid-cols-2">{f.points.map(([t, d]) => <div key={t} className="card p-7"><h2 className="display text-2xl">{t}</h2><p className="mt-2 text-muted">{d}</p></div>)}</div>
      </div></section>
    </Shell>
  );
}
