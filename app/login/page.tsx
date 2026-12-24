import AuthForm from "@/components/AuthForm";
export const metadata = { title: "Sign in | BookRouter" };
export default async function Page({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  return <AuthForm mode="login" notice={(await searchParams).notice} />;
}
