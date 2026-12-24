"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "./Header";

type Mode = "login" | "signup" | "forgot" | "reset";
const copy = {
  login: { h: "Welcome back", b: "Sign in" }, signup: { h: "Create your workspace", b: "Sign up" },
  forgot: { h: "Reset your password", b: "Send reset link" }, reset: { h: "Choose a new password", b: "Update password" },
};

const notices: Record<string, { t: "err" | "ok"; s: string }> = {
  confirmed: { t: "ok", s: "Your email is confirmed. Sign in to continue." },
  reset: { t: "err", s: "Open the reset link in the same browser where you requested it, or request a new one." },
  expired: { t: "err", s: "That link is invalid or has expired. Sign in or request a new one." },
};
const friendly = (m: string) =>
  /session missing/i.test(m) ? "Your reset link has expired. Request a new one." :
  /fetch|network|timed? ?out/i.test(m) ? "The connection timed out. Check your network and try again." :
  /rate limit/i.test(m) ? "Too many emails were requested. Wait a few minutes and try again." : m;
const withTimeout = <T,>(p: PromiseLike<T>) => Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(new Error("timeout")), 15000))]);

export default function AuthForm({ mode, plan, notice }: { mode: Mode; plan?: string; notice?: string }) {
  const router = useRouter();
  const [msg, setMsg] = useState<{ t: "err" | "ok"; s: string } | null>(notice ? notices[notice] ?? null : null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? ""), password = String(f.get("password") ?? "");
    try {
      const sb = createClient(); const origin = window.location.origin;
      if (mode === "signup") {
        const { data, error } = await withTimeout(sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") ?? "") }, emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(plan ? `/dashboard/billing?plan=${plan}` : "/dashboard")}` } }));
        if (error) throw error;
        if (data.session) router.push(plan ? `/dashboard/billing?plan=${plan}` : "/dashboard");
        else setMsg({ t: "ok", s: "Check your inbox to confirm your email, then sign in." });
      } else if (mode === "login") {
        const { error } = await withTimeout(sb.auth.signInWithPassword({ email, password })); if (error) throw error;
        router.push("/dashboard"); router.refresh();
      } else if (mode === "forgot") {
        const { error } = await withTimeout(sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` })); if (error) throw error;
        setMsg({ t: "ok", s: "If that address has an account, a reset link is on its way." });
      } else {
        const { error } = await withTimeout(sb.auth.updateUser({ password })); if (error) throw error;
        router.push("/dashboard");
      }
    } catch (err) {
      setMsg({ t: "err", s: friendly(err instanceof Error ? err.message : "Something went wrong") });
    } finally { setBusy(false); }
  }

  const input = "w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-brand";
  return (
    <div className="grid min-h-screen place-items-center bg-alt px-4">
      <div className="card w-full max-w-md p-8">
        <Logo />
        <h1 className="display mt-6 text-4xl">{copy[mode].h}</h1>
        {plan && mode === "signup" && <p className="mt-2 text-sm text-muted">Complete checkout for the <b className="capitalize">{plan}</b> plan after you create your account.</p>}
        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === "signup" && <input name="name" required placeholder="Full name" className={input} />}
          {mode !== "reset" && <input name="email" type="email" required placeholder="Work email" className={input} />}
          {mode !== "forgot" && <input name="password" type="password" required minLength={8} placeholder="Password (min 8 characters)" className={input} />}
          {msg && <p role="alert" className={`text-sm ${msg.t === "err" ? "text-red-600" : "text-green-700"}`}>{msg.s}</p>}
          <button disabled={busy} className="btn btn-primary w-full disabled:opacity-60">{busy ? "Please wait..." : copy[mode].b}</button>
        </form>
        <div className="mt-5 flex justify-between text-sm font-semibold text-muted">
          {mode === "login" && <><Link href="/signup">Sign up</Link><Link href="/forgot-password">Forgot password?</Link></>}
          {mode === "signup" && <Link href="/login">Already have an account? Sign in</Link>}
          {(mode === "forgot" || mode === "reset") && <Link href="/login">Back to sign in</Link>}
        </div>
      </div>
    </div>
  );
}
