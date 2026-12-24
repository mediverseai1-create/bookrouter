import Link from "next/link";
import { platform, solutionLinks, company } from "@/lib/nav";
import { Logo } from "./Header";

const cols = [
  { h: "Platform", l: [...platform, { href: "/pricing", t: "Pricing" }] },
  { h: "Solutions", l: solutionLinks },
  { h: "Company", l: [...company, { href: "/privacy-policy", t: "Privacy Policy" }, { href: "/terms", t: "Terms of Service" }] },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div><Logo /><p className="mt-4 max-w-xs text-sm text-white/60">AI-native lead qualification and routing for B2B revenue teams.</p></div>
        {cols.map((c) => (
          <div key={c.h}><h2 className="eyebrow !text-white/50">{c.h}</h2>
            <ul className="mt-4 space-y-2 text-sm">{c.l.map((i) => <li key={i.href}><Link className="text-white/85 hover:text-brand" href={i.href}>{i.t}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="container-x border-t border-white/10 py-6 text-xs text-white/50">© {new Date().getFullYear()} BookRouter. All rights reserved.</div>
    </footer>
  );
}
