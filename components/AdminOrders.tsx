"use client";

import { useEffect, useState } from "react";
import { money } from "@/lib/site";
import type { Order, OrderStatus } from "@/lib/orders";

const statuses: { v: OrderStatus; label: string }[] = [
  { v: "processing", label: "Confirmed / preparing" },
  { v: "shipped", label: "Shipped" },
  { v: "delivered", label: "Delivered" },
  { v: "cancelled", label: "Cancelled" },
];
const carriers = ["", "Canada Post", "UPS", "FedEx", "Purolator", "DHL", "Other"];

function Row({ o, onSaved }: { o: Order; onSaved: (o: Order) => void }) {
  const [status, setStatus] = useState<OrderStatus>(o.status);
  const [carrier, setCarrier] = useState(o.carrier || "");
  const [tracking, setTracking] = useState(o.trackingNumber || "");
  const [state, setState] = useState("");

  async function save() {
    setState("Saving…");
    const res = await fetch("/api/admin/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ number: o.number, status, carrier, trackingNumber: tracking }) });
    const data = await res.json().catch(() => ({}));
    if (res.ok) { onSaved(data.order); setState("Saved"); } else setState(data.error || "Couldn't save");
  }

  return (
    <li className="rounded-2xl bg-white border border-line p-5">
      <div className="flex flex-wrap justify-between gap-2 mb-3">
        <div>
          <p className="font-medium text-lg tracking-wide">{o.number}{o.test && <span className="ml-2 text-xs rounded-full bg-sand px-2 py-0.5 align-middle">Test</span>}</p>
          <p className="text-sm text-muted">{new Date(o.createdAt).toLocaleString("en-CA", { dateStyle: "medium", timeStyle: "short" })} · {o.name || "No name"} · {o.email}</p>
          {o.address && <p className="text-sm text-muted">Ship to: {o.address}</p>}
        </div>
        <p className="font-medium">{o.total !== undefined ? money(o.total) : money(o.subtotal)}</p>
      </div>
      <ul className="text-sm mb-4 space-y-0.5">
        {o.items.map((i) => <li key={`${i.id}${i.color}${i.size}`}>{i.qty} × {i.name} <span className="text-muted">({i.color}, {i.size})</span></li>)}
      </ul>
      <div className="grid sm:grid-cols-[1fr_1fr_1.2fr_auto] gap-3 items-end">
        <label className="text-sm flex flex-col gap-1">Status
          <select value={status} onChange={(e) => setStatus(e.target.value as OrderStatus)} className="field min-h-11">
            {statuses.map((s) => <option key={s.v} value={s.v}>{s.label}</option>)}
          </select>
        </label>
        <label className="text-sm flex flex-col gap-1">Carrier
          <select value={carrier} onChange={(e) => setCarrier(e.target.value)} className="field min-h-11">
            {carriers.map((c) => <option key={c} value={c}>{c || "None yet"}</option>)}
          </select>
        </label>
        <label className="text-sm flex flex-col gap-1">Tracking number
          <input value={tracking} onChange={(e) => setTracking(e.target.value)} className="field min-h-11" placeholder="e.g. 1234 5678 9012 3456" />
        </label>
        <button onClick={save} className="btn btn-dark min-h-11">Save</button>
      </div>
      {state && <p className="text-sm mt-2 text-muted" role="status">{state}</p>}
    </li>
  );
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [filter, setFilter] = useState<"open" | "all">("open");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/orders").then(async (r) => {
      const d = await r.json();
      if (r.ok) setOrders(d.orders); else setError(d.error || "Couldn't load orders");
    });
  }, []);

  const shown = (orders || []).filter((o) => filter === "all" || ["processing", "shipped"].includes(o.status));
  const count = (s: OrderStatus) => (orders || []).filter((o) => o.status === s).length;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <p className="eyebrow mb-2">Admin</p>
      <h1 className="text-4xl font-medium mb-6">Orders</h1>
      {orders && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[["To prepare", count("processing")], ["Shipped", count("shipped")], ["Delivered", count("delivered")], ["Cancelled", count("cancelled")]].map(([l, n]) => (
            <div key={l} className="rounded-xl bg-white border border-line p-4"><p className="text-sm text-muted">{l}</p><p className="text-2xl font-medium">{n}</p></div>
          ))}
        </div>
      )}
      <div className="flex gap-2 mb-6">
        <button onClick={() => setFilter("open")} aria-pressed={filter === "open"} className={`rounded-full px-4 py-2 text-sm ${filter === "open" ? "bg-ink text-white" : "bg-sand"}`}>Open orders</button>
        <button onClick={() => setFilter("all")} aria-pressed={filter === "all"} className={`rounded-full px-4 py-2 text-sm ${filter === "all" ? "bg-ink text-white" : "bg-sand"}`}>All orders</button>
      </div>
      {error && <p className="text-sale">{error}</p>}
      {!orders && !error && <p className="text-muted">Loading…</p>}
      {orders && shown.length === 0 && <p className="text-muted">No orders here yet.</p>}
      <ul className="space-y-4">
        {shown.map((o) => <Row key={o.number} o={o} onSaved={(n) => setOrders((all) => (all || []).map((x) => (x.number === n.number ? n : x)))} />)}
      </ul>
    </div>
  );
}
