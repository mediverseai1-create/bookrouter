import AuthForm from "@/components/AuthForm";
export const metadata = { title: "Sign up | BookRouter" };
export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  return <AuthForm mode="signup" plan={plan && ["starter", "growth", "scale"].includes(plan) ? plan : undefined} />;
}
