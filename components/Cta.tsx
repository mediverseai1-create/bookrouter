import Link from "next/link";
export default function Cta({ dark }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href="/signup" className={`btn ${dark ? "bg-white text-ink" : "btn-primary"}`}>Sign up</Link>
      <Link href="/login" className={`btn border ${dark ? "border-white/60 text-white" : "border-line"}`}>Sign in</Link>
    </div>
  );
}
