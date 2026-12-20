import { supabaseConfigured } from "@/lib/supabase/server";
import { requireUser } from "@/lib/session";
import Sidebar from "@/components/dash/Sidebar";

export const metadata = { title: "Dashboard | BookRouter" };
export default async function Layout({ children }: { children: React.ReactNode }) {
  if (!supabaseConfigured()) return <div className="grid min-h-screen place-items-center p-8"><div className="card max-w-lg p-8"><h1 className="display text-3xl">Supabase isn't configured</h1><p className="mt-3 text-muted">Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (see .env.example), then run supabase/schema.sql.</p></div></div>;
  const { user, plan } = await requireUser();
  return (
    <div className="flex min-h-screen flex-col bg-alt md:flex-row">
      <Sidebar email={user.email ?? ""} plan={plan.name} />
      <div className="flex-1 overflow-x-hidden p-6 md:p-10">{children}</div>
    </div>
  );
}
