"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/Header";
import { createClient } from "@/lib/supabase/client";

const items = [["/dashboard", "Overview"], ["/dashboard/leads", "Leads"], ["/dashboard/routing", "Routing"], ["/dashboard/meetings", "Meetings"], ["/dashboard/analytics", "Analytics"], ["/dashboard/billing", "Billing"], ["/dashboard/settings", "Settings"]];
export default function Sidebar({ email, plan }: { email: string; plan: string }) {
  const path = usePathname(); const router = useRouter();
  return (
    <aside className="flex shrink-0 flex-row gap-2 overflow-x-auto border-b border-line bg-white p-4 md:w-64 md:flex-col md:border-b-0 md:border-r">
      <div className="hidden md:block"><Logo /></div>
      <nav className="flex gap-1 md:mt-6 md:flex-col">
        {items.map(([h, l]) => <Link key={h} href={h} className={`whitespace-nowrap rounded-xl px-4 py-2 font-semibold ${path === h ? "bg-brand text-white" : "hover:bg-alt"}`}>{l}</Link>)}
      </nav>
      <div className="hidden text-sm md:mt-auto md:block">
        <p className="truncate text-muted">{email}</p><p className="eyebrow mt-1">{plan} plan</p>
        <button className="mt-3 font-bold text-red-600" onClick={async () => { await createClient().auth.signOut(); router.push("/"); router.refresh(); }}>Sign out</button>
      </div>
      <button className="ml-auto whitespace-nowrap font-bold text-red-600 md:hidden" onClick={async () => { await createClient().auth.signOut(); router.push("/"); router.refresh(); }}>Sign out</button>
    </aside>
  );
}
