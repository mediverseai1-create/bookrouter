import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { infoPages } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return infoPages.map((p) => ({ info: p.slug.split("/") })); }
export default async function Page({ params }: { params: Promise<{ info: string[] }> }) {
  const slug = (await params).info.join("/");
  const p = infoPages.find((x) => x.slug === slug); if (!p) notFound();
  return (
    <Shell><section className="container-x py-20">
      <p className="eyebrow">{p.eyebrow}</p>
      <h1 className="display mt-4 max-w-3xl text-6xl">{p.title}</h1>
      <p className="mt-6 max-w-2xl text-xl text-muted">{p.lead}</p>
      <div className="mt-12 grid max-w-4xl gap-5">{p.sections.map(([t, d]) => <div key={t} className="card p-7"><h2 className="display text-2xl">{t}</h2><p className="mt-2 text-muted">{d}</p></div>)}</div>
      <div className="mt-10 flex gap-3"><Link href="/signup" className="btn btn-primary">Sign up</Link><Link href="/login" className="btn btn-ghost">Sign in</Link></div>
    </section></Shell>
  );
}
