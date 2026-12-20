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

export default function AuthForm({ mode, plan }: { mode: Mode; plan?: string }) {
  const router = useRouter();
  const [msg, setMsg] = useState<{ t: "err" | "ok"; s: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? ""), password = String(f.get("password") ?? "");
    try {
      const sb = createClient(); const origin = window.location.origin;
      if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") ?? "") }, emailRedirectTo: `${origin}/auth/callback?next=${plan ? `/dashboard/billing?plan=${plan}` : "/dashboard"}` } });
        if (error) throw error;
        if (data.session) router.push(plan ? `/dashboard/billing?plan=${plan}` : "/dashboard");
        else setMsg({ t: "ok", s: "Check your inbox to confirm your email, then sign in." });
      } else if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.push("/dashboard"); router.refresh();
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setMsg({ t: "ok", s: "If that address has an account, a reset link is on its way." });
      } else {
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        router.push("/dashboard");
      }
    } catch (err) {
      setMsg({ t: "err", s: err instanceof Error ? err.message : "Something went wrong" });
    } finally { setBusy(false); }
  }

  const input = "w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-brand";
  return (
    <div className="grid min-h-screen place-items-center bg-alt px-4">
      <div className="card w-full max-w-md p-8">
        <Logo />
        <h1 className="display mt-6 text-4xl">{copy[mode].h}</h1>
        {plan && mode === "signup" && <p className="mt-2 text-sm text-muted">You'll pick up the <b>{plan}</b> plan right after sign up.</p>}
        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === "signup" && <input name="name" required placeholder="Full name" className={input} />}
          {mode !== "reset" && <input name="email" type="email" required placeholder="Work email" className={input} />}
          {mode !== "forgot" && <input name="password" type="password" required minLength={8} placeholder="Password (min 8 characters)" className={input} />}
          {msg && <p role="alert" className={`text-sm ${msg.t === "err" ? "text-red-600" : "text-green-700"}`}>{msg.s}</p>}
          <button disabled={busy} className="btn btn-primary w-full disabled:opacity-60">{busy ? "Please wait…" : copy[mode].b}</button>
        </form>
        <div className="mt-5 flex justify-between text-sm font-semibold text-muted">
          {mode === "login" && <><Link href="/signup">Create account</Link><Link href="/forgot-password">Forgot password?</Link></>}
          {mode === "signup" && <Link href="/login">Already have an account? Sign in</Link>}
          {(mode === "forgot" || mode === "reset") && <Link href="/login">Back to sign in</Link>}
        </div>
      </div>
    </div>
  );
}
