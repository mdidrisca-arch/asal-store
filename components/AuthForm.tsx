"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const next = useSearchParams().get("next") || "/account";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    const data = await res?.json().catch(() => ({}));
    if (!res?.ok) {
      setError(data?.error || "Something went wrong. Please try again.");
      setBusy(false);
      return;
    }
    window.dispatchEvent(new Event("asal-auth"));
    router.push(next.startsWith("/") ? next : "/account");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-md px-4 sm:px-6 py-16 sm:py-24">
      <h1 className="text-4xl font-medium mb-2">{mode === "login" ? "Sign in" : "Create your account"}</h1>
      <p className="text-muted mb-8">
        {mode === "login" ? "See your orders and track deliveries." : "Track every order in one place and check out faster."}
      </p>
      <form onSubmit={submit} className="space-y-5">
        {mode === "register" && (
          <label className="flex flex-col gap-2">Full name<input name="name" required autoComplete="name" className="field" /></label>
        )}
        <label className="flex flex-col gap-2">Email<input name="email" type="email" required autoComplete="email" className="field" /></label>
        <label className="flex flex-col gap-2">
          Password
          <input name="password" type="password" required minLength={mode === "register" ? 8 : undefined} autoComplete={mode === "login" ? "current-password" : "new-password"} className="field" />
          {mode === "register" && <span className="text-sm text-muted">At least 8 characters.</span>}
        </label>
        {error && <p role="alert" className="text-sale">{error}</p>}
        <button disabled={busy} className="btn btn-dark w-full">{busy ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button>
      </form>
      <p className="mt-6 text-center text-muted">
        {mode === "login" ? (
          <>New to ASAL? <Link href={`/account/register${next !== "/account" ? `?next=${encodeURIComponent(next)}` : ""}`} className="underline text-ink">Create an account</Link></>
        ) : (
          <>Already have an account? <Link href="/account/login" className="underline text-ink">Sign in</Link></>
        )}
      </p>
      <p className="mt-3 text-center text-sm text-muted">Just want to check an order? <Link href="/track" className="underline">Track it without signing in</Link></p>
    </div>
  );
}
