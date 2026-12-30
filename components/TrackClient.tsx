"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { money } from "@/lib/site";
import type { PublicOrder } from "@/lib/orders";

const steps = [
  { key: "processing", label: "Confirmed" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
];
const fmt = (d: string) => new Date(d).toLocaleString("en-CA", { dateStyle: "medium", timeStyle: "short" });

export default function TrackClient() {
  const sp = useSearchParams();
  const [number, setNumber] = useState(sp.get("order") || "");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<PublicOrder | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const look = useCallback(async (num: string, em: string, quiet = false) => {
    setBusy(true);
    if (!quiet) setError("");
    const res = await fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ number: num, email: em }) }).catch(() => null);
    const data = await res?.json().catch(() => ({}));
    setBusy(false);
    if (res?.ok) setOrder(data.order);
    else if (!quiet) setError(data?.error || "Something went wrong.");
  }, []);

  // From "Track this order" links: try straight away (works when signed in)
  useEffect(() => {
    const n = sp.get("order");
    if (n) look(n, "", true);
  }, [sp, look]);

  const current = order ? steps.findIndex((s) => s.key === order.status) : -1;

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
      <p className="eyebrow mb-2">Order status</p>
      <h1 className="text-4xl sm:text-5xl font-medium mb-3">Track your order</h1>
      <p className="text-muted mb-8">Enter your order number (it starts with ASAL-) and the email you used at checkout.</p>

      <form onSubmit={(e) => { e.preventDefault(); look(number, email); }} className="grid sm:grid-cols-[1fr_1fr_auto] gap-3 mb-10">
        <label className="flex flex-col gap-1.5 text-sm">Order number
          <input value={number} onChange={(e) => setNumber(e.target.value)} required placeholder="ASAL-XXXXXX" className="field uppercase" />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required={!order} placeholder="you@example.com" className="field" />
        </label>
        <button disabled={busy} className="btn btn-dark self-end">{busy ? "Looking…" : "Track"}</button>
      </form>
      {error && <p role="alert" className="text-sale mb-8">{error}</p>}

      {order && (
        <section aria-label={`Order ${order.number}`} className="rounded-2xl bg-white border border-line p-6 sm:p-8">
          <div className="flex flex-wrap justify-between gap-3 mb-6">
            <div>
              <p className="text-sm text-muted">Order</p>
              <p className="text-2xl font-medium tracking-wide">{order.number}</p>
              <p className="text-sm text-muted">Placed {fmt(order.createdAt)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted">Status</p>
              <p className="text-2xl font-medium">{order.label}</p>
            </div>
          </div>
          {order.test && <p className="rounded-xl bg-sand px-4 py-3 text-sm mb-6">Test order placed in preview mode. No payment was taken.</p>}

          {order.status === "cancelled" ? (
            <p className="text-sale mb-6">{order.note}</p>
          ) : (
            <ol className="grid grid-cols-3 gap-2 mb-6" aria-label="Progress">
              {steps.map((s, i) => {
                const done = i <= current;
                return (
                  <li key={s.key} className="text-center">
                    <div className={`h-2 rounded-full mb-2 ${done ? "bg-tan-dark" : "bg-line"}`} />
                    <span className={`text-sm ${done ? "font-medium" : "text-muted"}`}>{done ? "✓ " : ""}{s.label}</span>
                  </li>
                );
              })}
            </ol>
          )}
          <p className="text-muted mb-6">{order.note}</p>

          {order.trackingNumber && (
            <div className="rounded-xl bg-sand p-4 mb-6">
              <p className="text-sm text-muted">{order.carrier || "Carrier"} tracking number</p>
              <p className="font-medium text-lg">{order.trackingNumber}</p>
              {order.trackingUrl && <a href={order.trackingUrl} target="_blank" rel="noopener noreferrer" className="underline">Track with {order.carrier}</a>}
            </div>
          )}

          <ul className="divide-y divide-line border-y border-line mb-4">
            {order.items.map((i) => (
              <li key={`${i.id}${i.color}${i.size}`} className="py-3 flex gap-4 items-center">
                <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-sand shrink-0"><Image src={i.image} alt="" fill sizes="48px" className="object-cover" /></div>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${i.slug}`} className="font-medium">{i.name}</Link>
                  <p className="text-sm text-muted">{i.color} · {i.size} · Qty {i.qty}</p>
                </div>
                <span>{money(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          {order.total !== undefined && <p className="flex justify-between font-medium text-lg mb-6"><span>Total</span><span>{money(order.total)}</span></p>}

          <h2 className="font-medium mb-3">History</h2>
          <ul className="space-y-2 text-sm">
            {order.history.filter((h) => h.status !== "pending").slice().reverse().map((h, i) => (
              <li key={i} className="flex gap-3"><span className="text-muted w-40 shrink-0">{fmt(h.at)}</span><span>{steps.find((s) => s.key === h.status)?.label ?? (h.status === "cancelled" ? "Cancelled" : h.status)}{h.note ? `: ${h.note}` : ""}</span></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
