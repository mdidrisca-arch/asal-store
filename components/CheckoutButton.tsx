"use client";

import { useState } from "react";
import { useStore } from "./StoreProvider";
import { LockIcon } from "./Icons";

// Sends the cart to our server, which builds a Stripe Checkout session
// using the real prices from lib/products.ts, then redirects to Stripe.
export default function CheckoutButton() {
  const { lines } = useStore();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function go() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: lines.map((l) => ({ id: l.id, color: l.color, size: l.size, qty: l.qty })) }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout is not available right now.");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <div>
      <button onClick={go} disabled={busy || lines.length === 0} className="btn btn-dark w-full">
        <LockIcon className="size-4" /> {busy ? "Opening secure checkout…" : "Checkout"}
      </button>
      {error && <p role="alert" className="mt-2 text-sm text-sale">{error}</p>}
    </div>
  );
}
