"use client";

import { useState } from "react";
import { useStore } from "./StoreProvider";
import { LockIcon } from "./Icons";

// Sends the cart to our server, which gives the order its number and then
// opens Stripe's secure checkout (or places a test order in preview mode).
export default function CheckoutButton() {
  const { lines } = useStore();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [needEmail, setNeedEmail] = useState(false);
  const [email, setEmail] = useState("");

  async function go(e?: React.FormEvent) {
    e?.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, items: lines.map((l) => ({ id: l.id, color: l.color, size: l.size, qty: l.qty })) }),
      });
      const data = await res.json();
      if (data.needEmail) {
        setNeedEmail(true);
        setBusy(false);
        return;
      }
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout is not available right now.");
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  if (needEmail)
    return (
      <form onSubmit={go} className="space-y-2">
        <label htmlFor="co-email" className="block text-sm">Your email, for the order number and updates</label>
        <input id="co-email" type="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} className="field" placeholder="you@example.com" />
        <p className="text-xs text-muted">Store preview: this places a test order. No payment is taken.</p>
        <button disabled={busy} className="btn btn-dark w-full"><LockIcon className="size-4" /> {busy ? "Placing order…" : "Place test order"}</button>
        {error && <p role="alert" className="text-sm text-sale">{error}</p>}
      </form>
    );

  return (
    <div>
      <button onClick={() => go()} disabled={busy || lines.length === 0} className="btn btn-dark w-full">
        <LockIcon className="size-4" /> {busy ? "Opening secure checkout…" : "Checkout"}
      </button>
      {error && <p role="alert" className="mt-2 text-sm text-sale">{error}</p>}
    </div>
  );
}
