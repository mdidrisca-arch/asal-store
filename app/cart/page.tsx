"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/StoreProvider";
import QtyPicker from "@/components/QtyPicker";
import CheckoutButton from "@/components/CheckoutButton";
import PaymentBadges from "@/components/PaymentBadges";
import { getProductById } from "@/lib/products";
import { money, site } from "@/lib/site";

export default function CartPage() {
  const { ready, lines, subtotal, setQty, remove } = useStore();
  if (!ready) return <div className="mx-auto max-w-7xl px-6 py-20">Loading your cart…</div>;

  if (lines.length === 0)
    return (
      <div className="mx-auto max-w-xl px-6 py-28 text-center">
        <h1 className="text-4xl font-medium mb-4">Your cart is empty</h1>
        <p className="text-muted mb-8">Find something you&apos;ll wear for years.</p>
        <Link href="/shop" className="btn btn-dark">Shop the collection</Link>
      </div>
    );

  const freeShip = subtotal >= site.freeShippingOver;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
      <h1 className="text-4xl sm:text-5xl font-medium mb-10">Your cart</h1>
      <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
        <ul className="divide-y divide-line border-y border-line">
          {lines.map((l) => {
            const p = getProductById(l.id)!;
            return (
              <li key={l.key} className="py-6 flex gap-5">
                <Link href={`/product/${p.slug}`} className="relative w-24 sm:w-28 aspect-[4/5] shrink-0 rounded-xl overflow-hidden bg-sand">
                  <Image src={p.images[0]} alt={p.name} fill sizes="112px" className="object-cover" />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link href={`/product/${p.slug}`} className="text-lg font-medium">{p.name}</Link>
                      <p className="text-muted mt-1">{l.color} · Size {l.size}</p>
                      <p className="text-muted">{money(p.price)} each</p>
                    </div>
                    <p className="text-lg font-medium">{money(p.price * l.qty)}</p>
                  </div>
                  <div className="mt-auto pt-4 flex items-center gap-6">
                    <QtyPicker value={l.qty} onChange={(q) => setQty(l.key, q)} max={Math.min(p.stock, 10)} small label={p.name} />
                    <button onClick={() => remove(l.key)} className="text-sm underline text-muted hover:text-ink">Remove</button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="rounded-2xl bg-white border border-line p-6 sm:p-8 space-y-4 lg:sticky lg:top-32" aria-label="Order summary">
          <h2 className="text-xl font-medium">Order summary</h2>
          <div className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{freeShip ? "Free" : `From ${money(site.standardShipping)}`}</span>
          </div>
          <div className="flex justify-between text-muted"><span>Taxes</span><span>Calculated at checkout</span></div>
          <div className="flex justify-between text-lg font-medium pt-4 border-t border-line"><span>Estimated total</span><span>{money(subtotal + (freeShip ? 0 : site.standardShipping))}</span></div>
          <p className="text-sm text-muted">Have a discount code? Add it on the secure checkout page.</p>
          <CheckoutButton />
          <PaymentBadges light />
          <Link href="/shop" className="block text-center underline text-sm">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
