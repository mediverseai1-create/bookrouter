import { requireUser } from "@/lib/session";
import { H, Panel } from "@/components/dash/ui";
import { ProfileForm } from "@/components/dash/Forms";

export default async function Settings() {
  const { sb, user } = await requireUser();
  const { data: p } = await sb.from("profiles").select("full_name,company").eq("id", user.id).maybeSingle();
  return (<><H>Settings</H><Panel title="Profile"><p className="mb-4 text-sm text-muted">Signed in as {user.email}</p><ProfileForm name={p?.full_name ?? ""} company={p?.company ?? ""} /></Panel></>);
}
