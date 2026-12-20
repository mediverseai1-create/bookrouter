import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { solutions } from "@/lib/content";

export function generateStaticParams() { return solutions.map((s) => ({ slug: s.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = solutions.find((x) => x.slug === slug); if (!s) notFound();
  return (
    <Shell><section className="container-x py-20">
      <p className="eyebrow">Solutions · {s.name}</p>
      <h1 className="display mt-4 max-w-3xl text-6xl">{s.headline}</h1>
      <p className="mt-6 max-w-2xl text-xl text-muted">{s.body}</p>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">{s.wins.map((w) => <li key={w} className="card p-6 font-bold">✓ {w}</li>)}</ul>
      <div className="mt-10 flex gap-3"><Link href="/signup" className="btn btn-primary">Sign up</Link><Link href="/login" className="btn btn-ghost">Sign in</Link></div>
    </section></Shell>
  );
}
