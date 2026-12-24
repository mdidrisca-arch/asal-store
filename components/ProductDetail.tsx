"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { money, site } from "@/lib/site";
import { useStore } from "./StoreProvider";
import QtyPicker from "./QtyPicker";
import PaymentBadges from "./PaymentBadges";
import { HeartIcon, ReturnIcon, TruckIcon } from "./Icons";

export default function ProductDetail({ p }: { p: Product }) {
  const { add, wishlist, toggleWish } = useStore();
  const [img, setImg] = useState(0);
  const [color, setColor] = useState(p.colors[0].name);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [open, setOpen] = useState<string>("details");
  const soldOut = p.stock <= 0;
  const wished = wishlist.includes(p.id);

  function addToCart() {
    if (!size) {
      setSizeError(true);
      return;
    }
    add(p.id, color, size, qty);
  }

  const sections = [
    { id: "details", title: "Details & care", body: <ul className="list-disc pl-5 space-y-1">{p.details.map((d) => <li key={d}>{d}</li>)}</ul> },
    { id: "shipping", title: "Shipping", body: <p>Free standard shipping across Canada on orders over {money(site.freeShippingOver)}. Standard delivery takes 3 to 7 business days; express takes 1 to 3. <Link href="/shipping-returns" className="underline">More info</Link></p> },
    { id: "returns", title: "Returns", body: <p>Not quite right? Return unworn items within {site.returnDays} days for a full refund. <Link href="/shipping-returns" className="underline">How returns work</Link></p> },
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
      {/* Gallery */}
      <div className="flex flex-col-reverse sm:flex-row gap-4">
        {p.images.length > 1 && (
          <div className="flex sm:flex-col gap-3">
            {p.images.map((src, i) => (
              <button key={src} onClick={() => setImg(i)} aria-label={`Show image ${i + 1}`} aria-pressed={img === i} className={`relative w-20 h-24 rounded-lg overflow-hidden bg-sand border-2 ${img === i ? "border-ink" : "border-transparent"}`}>
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
        <div className="relative flex-1 aspect-[4/5] rounded-2xl overflow-hidden bg-sand">
          <Image src={p.images[img]} alt={p.name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      </div>

      {/* Info */}
      <div className="lg:pt-4">
        {p.isNew && <p className="eyebrow mb-3">New arrival</p>}
        <h1 className="text-4xl sm:text-5xl font-medium leading-tight mb-4">{p.name}</h1>
        <div className="flex items-center gap-4 mb-5">
          <p className="text-2xl">
            {p.compareAt && <span className="text-muted line-through mr-3 text-xl">{money(p.compareAt)}</span>}
            <span className={p.compareAt ? "text-sale" : ""}>{money(p.price)}</span>
          </p>
        </div>
        <p className="text-muted text-lg leading-relaxed mb-8">{p.description}</p>

        <fieldset className="mb-6">
          <legend className="mb-3">Colour: <span className="font-medium">{color}</span></legend>
          <div className="flex gap-2">
            {p.colors.map((c) => (
              <button key={c.name} onClick={() => setColor(c.name)} aria-label={c.name} aria-pressed={color === c.name} className={`size-12 rounded-full grid place-items-center border-2 ${color === c.name ? "border-ink" : "border-transparent"}`}>
                <span className="size-9 rounded-full border border-black/15" style={{ background: c.hex }} />
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <legend>Size{size && <>: <span className="font-medium">{size}</span></>}</legend>
            <Link href="/size-guide" className="text-sm underline">Size guide</Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {p.sizes.map((s) => (
              <button key={s} onClick={() => { setSize(s); setSizeError(false); }} aria-pressed={size === s} disabled={soldOut} className={`min-w-14 h-12 px-3 rounded-lg border text-sm font-medium disabled:opacity-40 ${size === s ? "bg-ink text-white border-ink" : "bg-white border-[#c9c1b4] hover:border-ink"}`}>
                {s}
              </button>
            ))}
          </div>
          {sizeError && <p role="alert" className="text-sale text-sm mt-2">Please choose a size.</p>}
        </fieldset>

        {!soldOut && p.stock <= 10 && <p className="text-sale text-sm mb-4">Only {p.stock} left in stock</p>}

        <div className="flex flex-wrap gap-3 mb-4">
          {!soldOut && <QtyPicker value={qty} onChange={(n) => setQty(Math.max(1, n))} max={Math.min(p.stock, 10)} label={p.name} />}
          <button onClick={addToCart} disabled={soldOut} className="btn btn-dark flex-1 min-w-48">
            {soldOut ? "Sold out" : `Add to cart · ${money(p.price * qty)}`}
          </button>
          <button onClick={() => toggleWish(p.id)} aria-pressed={wished} aria-label={wished ? "Remove from wishlist" : "Save to wishlist"} className="size-12 rounded-full border border-[#c9c1b4] bg-white grid place-items-center">
            <HeartIcon className={`size-5 ${wished ? "text-sale" : ""}`} filled={wished} />
          </button>
        </div>
        {soldOut && (
          <p className="text-sm text-muted mb-4">
            Back soon. <Link href="/contact" className="underline">Contact us</Link> to hear when it&apos;s restocked.
          </p>
        )}

        <div className="mb-8"><PaymentBadges light /></div>

        <ul className="grid sm:grid-cols-2 gap-3 mb-8 text-sm">
          <li className="flex items-center gap-3 rounded-xl bg-sand p-4"><TruckIcon className="size-5 text-tan-dark shrink-0" /> Free shipping over {money(site.freeShippingOver)}</li>
          <li className="flex items-center gap-3 rounded-xl bg-sand p-4"><ReturnIcon className="size-5 text-tan-dark shrink-0" /> {site.returnDays}-day free returns</li>
        </ul>

        <div className="border-t border-line">
          {sections.map((s) => (
            <div key={s.id} className="border-b border-line">
              <button onClick={() => setOpen(open === s.id ? "" : s.id)} aria-expanded={open === s.id} className="w-full flex justify-between items-center py-5 text-left font-medium">
                {s.title} <span aria-hidden="true" className="text-xl">{open === s.id ? "−" : "+"}</span>
              </button>
              {open === s.id && <div className="pb-5 text-muted leading-relaxed">{s.body}</div>}
            </div>
          ))}
        </div>

        <section id="reviews" className="pt-10">
          <h2 className="text-2xl font-medium mb-2">Reviews</h2>
          <p className="text-muted">
            No reviews yet. Bought this? <Link href="/contact" className="underline">Tell us what you think</Link> and your review will appear here.
          </p>
        </section>
      </div>
    </div>
  );
}
