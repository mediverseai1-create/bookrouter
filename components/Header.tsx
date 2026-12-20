"use client";
import Link from "next/link";
import { useState } from "react";
import { platform, resources, company } from "@/lib/nav";

const menus = [
  { label: "Platform", items: platform },
  { label: "Resources", items: resources },
  { label: "Company", items: company },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-serif text-xl font-extrabold">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden><rect width="30" height="30" rx="9" fill="#ff5a1f"/><path d="M8 21V9h7a4 4 0 010 8h-4m4 0l5 4" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
      BookRouter
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  return (
    <header className="sticky top-3 z-50 container-x w-full">
      <div className="flex items-center justify-between rounded-full border border-line bg-white/95 px-6 py-3 shadow-sm backdrop-blur" onMouseLeave={() => setOpen(null)}>
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {menus.map((m) => (
            <div key={m.label} className="relative" onMouseEnter={() => setOpen(m.label)}>
              <button className="rounded-full px-4 py-2 text-[15px] font-semibold hover:bg-black/5" aria-expanded={open === m.label}>{m.label} ▾</button>
              {open === m.label && (
                <div className="absolute left-0 top-full w-80 pt-3">
                  <div className="card p-2 shadow-xl">
                    {m.items.map((i) => (
                      <Link key={i.href} href={i.href} onClick={() => setOpen(null)} className="block rounded-2xl p-3 hover:bg-alt">
                        <div className="font-bold">{i.t}</div><div className="text-sm text-muted">{i.d}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <Link href="/enterprise" className="rounded-full px-4 py-2 text-[15px] font-semibold hover:bg-black/5">Enterprise</Link>
          <Link href="/pricing" className="rounded-full px-4 py-2 text-[15px] font-semibold hover:bg-black/5">Pricing</Link>
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className="btn btn-ghost !py-2">Sign in</Link>
          <Link href="/signup" className="btn btn-primary !py-2.5">Sign up</Link>
        </div>
        <button className="lg:hidden" aria-label="Menu" onClick={() => setMobile(!mobile)}>☰</button>
      </div>
      {mobile && (
        <div className="card mt-2 flex flex-col gap-1 p-4 lg:hidden">
          {[...platform, ...resources, ...company].map((i) => <Link key={i.href} href={i.href} onClick={() => setMobile(false)} className="py-1.5 font-semibold">{i.t}</Link>)}
          <Link href="/enterprise" className="py-1.5 font-semibold">Enterprise</Link>
          <Link href="/pricing" className="py-1.5 font-semibold">Pricing</Link>
          <div className="mt-2 flex gap-2"><Link href="/login" className="btn btn-ghost border border-line flex-1">Sign in</Link><Link href="/signup" className="btn btn-primary flex-1">Sign up</Link></div>
        </div>
      )}
    </header>
  );
}
