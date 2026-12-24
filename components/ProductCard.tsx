"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { money } from "@/lib/site";
import { origins } from "@/lib/products";
import { useStore } from "./StoreProvider";
import { HeartIcon } from "./Icons";

export default function ProductCard({ p }: { p: Product }) {
  const { wishlist, toggleWish } = useStore();
  const wished = wishlist.includes(p.id);
  const soldOut = p.stock <= 0;
  return (
    <div className="group relative">
      <Link href={`/product/${p.slug}`} className="block">
        <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-sand">
          <Image
            src={p.images[0]}
            alt={p.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover transition-opacity duration-500 ${p.images[1] ? "group-hover:opacity-0" : ""}`}
          />
          {p.images[1] && (
            <Image src={p.images[1]} alt="" fill sizes="25vw" className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          )}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {soldOut && <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium">Sold out</span>}
            {!soldOut && p.compareAt && <span className="rounded-full bg-sale text-white px-2.5 py-1 text-xs font-medium">Sale</span>}
            {!soldOut && p.isNew && <span className="rounded-full bg-ink text-white px-2.5 py-1 text-xs font-medium">New</span>}
          </div>
        </div>
        {p.origin && (
          <p className="eyebrow mt-3 -mb-1.5 text-[11px]">{origins.find((o) => o.name === p.origin)?.label}</p>
        )}
        <div className="mt-3 flex items-start justify-between gap-3">
          <h3 className="font-medium leading-snug">{p.name}</h3>
          <p className="shrink-0 text-right">
            {p.compareAt && <span className="block text-sm text-muted line-through">{money(p.compareAt)}</span>}
            <span className={p.compareAt ? "text-sale font-medium" : ""}>{money(p.price)}</span>
          </p>
        </div>
        <div className="mt-2 flex gap-1.5" aria-label={`${p.colors.length} colours`}>
          {p.colors.map((c) => (
            <span key={c.name} title={c.name} className="size-3.5 rounded-full border border-black/15" style={{ background: c.hex }} />
          ))}
        </div>
      </Link>
      <button
        onClick={() => toggleWish(p.id)}
        aria-label={wished ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
        aria-pressed={wished}
        className="absolute top-2 right-2 size-11 grid place-items-center rounded-full bg-white/90 hover:bg-white text-ink"
      >
        <HeartIcon className={`size-5 ${wished ? "text-sale" : ""}`} filled={wished} />
      </button>
    </div>
  );
}
