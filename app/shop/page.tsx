import { Suspense } from "react";
import type { Metadata } from "next";
import ShopClient from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop ASAL clothing: tees, hoodies, blazers and coats in natural tones.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-6 py-20">Loading…</div>}>
      <ShopClient />
    </Suspense>
  );
}
