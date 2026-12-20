import Link from "next/link";
import { platform, resources, company } from "@/lib/nav";
import { Logo } from "./Header";

const cols = [
  { h: "Platform", l: platform },
  { h: "Resources", l: resources },
  { h: "Company", l: company },
  { h: "Solutions", l: [
    { href: "/solutions/marketing", t: "Marketing" }, { href: "/solutions/sales", t: "Sales" },
    { href: "/solutions/revops", t: "RevOps" }, { href: "/solutions/scale-ups", t: "Scale-ups" } ] },
  { h: "Legal", l: [
    { href: "/privacy-policy", t: "Privacy Policy" }, { href: "/terms", t: "Terms" }, { href: "/security", t: "Security" } ] },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="container-x grid gap-10 py-16 md:grid-cols-6">
        <div className="md:col-span-1"><div className="[&_a]:text-white"><Logo /></div>
          <p className="mt-4 text-sm text-white/60">Turn every visit into a booked meeting with the right rep.</p></div>
        {cols.map((c) => (
          <div key={c.h}><h4 className="eyebrow !text-white/50">{c.h}</h4>
            <ul className="mt-4 space-y-2 text-sm">{c.l.map((i) => <li key={i.href}><Link className="text-white/85 hover:text-brand" href={i.href}>{i.t}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="container-x flex flex-wrap justify-between gap-2 border-t border-white/10 py-6 text-xs text-white/50">
        <span>© {new Date().getFullYear()} BookRouter. All rights reserved.</span>
        <span>Built for teams that own pipeline.</span>
      </div>
    </footer>
  );
}
