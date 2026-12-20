import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { platformPages } from "@/lib/content";

export function generateStaticParams() { return platformPages.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const f = platformPages.find((p) => p.slug === slug); return { title: f ? `${f.name} | BookRouter` : "BookRouter" };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const f = platformPages.find((p) => p.slug === slug); if (!f) notFound();
  return (
    <Shell>
      <section className="container-x pb-16 pt-20">
        <p className="eyebrow">Platform · {f.name}</p>
        <h1 className="display mt-4 max-w-3xl text-6xl">{f.tagline}</h1>
        <p className="mt-6 max-w-2xl text-xl text-muted">{f.intro}</p>
        <div className="mt-8 flex gap-3"><Link href="/signup" className="btn btn-primary">Sign up</Link><Link href="/login" className="btn btn-ghost">Sign in</Link></div>
      </section>
      <section className="bg-alt py-16"><div className="container-x">
        <div className="flex flex-wrap items-center gap-3">{f.flow.map((s, i) => <span key={s} className="flex items-center gap-3"><span className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-white">{s}</span>{i < f.flow.length - 1 && <span className="text-brand">→</span>}</span>)}</div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">{f.points.map(([t, d]) => <div key={t} className="card p-7"><h3 className="display text-2xl">{t}</h3><p className="mt-2 text-muted">{d}</p></div>)}</div>
      </div></section>
    </Shell>
  );
}
