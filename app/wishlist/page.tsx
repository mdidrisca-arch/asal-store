"use client";

import Link from "next/link";
import { useStore } from "@/components/StoreProvider";
import ProductCard from "@/components/ProductCard";
import { getProductById } from "@/lib/products";

export default function WishlistPage() {
  const { ready, wishlist } = useStore();
  const items = wishlist.map(getProductById).filter((p) => !!p);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
      <h1 className="text-4xl sm:text-5xl font-medium mb-3">Wishlist</h1>
      <p className="text-muted mb-10">Saved on this device. Tap the heart on any product to add it here.</p>
      {ready && items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl mb-6">Nothing saved yet.</p>
          <Link href="/shop" className="btn btn-dark">Browse the shop</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
          {items.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </div>
  );
}
