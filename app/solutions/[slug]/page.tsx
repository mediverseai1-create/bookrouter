import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import Cta from "@/components/Cta";
import { Check } from "@/components/Icons";
import { solutions } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return solutions.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = solutions.find((x) => x.slug === slug); return { title: s ? `${s.name} | BookRouter` : "BookRouter" };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = solutions.find((x) => x.slug === slug); if (!s) notFound();
  return (
    <Shell><section className="container-x py-20">
      <p className="eyebrow">Solutions: {s.name}</p>
      <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl">{s.headline}</h1>
      <p className="mt-6 max-w-2xl text-xl text-muted">{s.body}</p>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">{s.wins.map((w) => <li key={w} className="card flex gap-3 p-6 font-bold"><Check />{w}</li>)}</ul>
      <div className="mt-10"><Cta /></div>
    </section></Shell>
  );
}
