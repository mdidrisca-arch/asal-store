"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useStore } from "./StoreProvider";
import { CloseIcon, LockIcon } from "./Icons";
import QtyPicker from "./QtyPicker";
import { getProductById } from "@/lib/products";
import { money, site } from "@/lib/site";
import CheckoutButton from "./CheckoutButton";

export default function CartDrawer() {
  const { drawerOpen, setDrawerOpen, lines, subtotal, setQty, remove } = useStore();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen, setDrawerOpen]);

  if (!drawerOpen) return null;
  const left = site.freeShippingOver - subtotal;
  const pct = Math.min(100, (subtotal / site.freeShippingOver) * 100);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your cart">
      <div className="absolute inset-0 bg-black/40" onClick={() => setDrawerOpen(false)} />
      <aside className="absolute inset-y-0 right-0 w-full max-w-md bg-paper flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 h-16 border-b border-line">
          <h2 className="text-lg font-medium">Your cart</h2>
          <button aria-label="Close cart" onClick={() => setDrawerOpen(false)} className="p-2 -mr-2"><CloseIcon /></button>
        </div>

        {lines.length === 0 ? (
          <div className="flex-1 grid place-items-center p-8 text-center">
            <div>
              <p className="text-muted mb-6">Your cart is empty.</p>
              <Link href="/shop" onClick={() => setDrawerOpen(false)} className="btn btn-dark">Start shopping</Link>
            </div>
          </div>
        ) : (
          <>
            <div className="px-6 py-4 border-b border-line">
              <p className="text-sm mb-2">
                {left > 0 ? <>You&apos;re <strong>{money(left)}</strong> away from free shipping</> : <>You&apos;ve unlocked <strong>free shipping</strong></>}
              </p>
              <div className="h-1.5 rounded-full bg-line overflow-hidden" aria-hidden="true">
                <div className="h-full bg-tan-dark" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <ul className="flex-1 overflow-y-auto divide-y divide-line px-6">
              {lines.map((l) => {
                const p = getProductById(l.id)!;
                return (
                  <li key={l.key} className="py-5 flex gap-4">
                    <Link href={`/product/${p.slug}`} onClick={() => setDrawerOpen(false)} className="relative w-20 h-24 shrink-0 rounded-lg overflow-hidden bg-sand">
                      <Image src={p.images[0]} alt={p.name} fill sizes="80px" className="object-cover" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <Link href={`/product/${p.slug}`} onClick={() => setDrawerOpen(false)} className="font-medium leading-snug">{p.name}</Link>
                        <span className="font-medium">{money(p.price * l.qty)}</span>
                      </div>
                      <p className="text-sm text-muted mt-0.5">{l.color} · {l.size}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <QtyPicker value={l.qty} onChange={(q) => setQty(l.key, q)} max={Math.min(p.stock, 10)} small label={p.name} />
                        <button onClick={() => remove(l.key)} className="text-sm underline text-muted hover:text-ink">Remove</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-line px-6 py-5 space-y-3 bg-white">
              <div className="flex justify-between text-lg"><span>Subtotal</span><span className="font-medium">{money(subtotal)}</span></div>
              <p className="text-sm text-muted">Shipping, taxes and discount codes are added at checkout.</p>
              <CheckoutButton />
              <Link href="/cart" onClick={() => setDrawerOpen(false)} className="btn btn-outline w-full">View cart</Link>
              <p className="flex items-center justify-center gap-2 text-xs text-muted"><LockIcon className="size-4" /> Secure checkout · Visa, Mastercard, Amex, Apple Pay, Google Pay</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
