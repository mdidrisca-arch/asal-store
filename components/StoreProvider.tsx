"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductById } from "@/lib/products";

export type CartLine = { key: string; id: string; color: string; size: string; qty: number };

type Store = {
  ready: boolean;
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (id: string, color: string, size: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  wishlist: string[];
  toggleWish: (id: string) => void;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
};

const Ctx = createContext<Store | null>(null);
const CART_KEY = "asal-cart-v1";
const WISH_KEY = "asal-wishlist-v1";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    // Drop anything that is no longer in the catalog
    setLines(load<CartLine[]>(CART_KEY, []).filter((l) => getProductById(l.id)));
    setWishlist(load<string[]>(WISH_KEY, []).filter((id) => getProductById(id)));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines));
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [lines, wishlist, ready]);

  const add = useCallback((id: string, color: string, size: string, qty = 1) => {
    const p = getProductById(id);
    if (!p || p.stock <= 0) return;
    const key = `${id}|${color}|${size}`;
    setLines((prev) => {
      const found = prev.find((l) => l.key === key);
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + qty, p.stock, 10) } : l));
      return [...prev, { key, id, color, size, qty: Math.min(qty, p.stock, 10) }];
    });
    setDrawerOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      prev.flatMap((l) => {
        if (l.key !== key) return [l];
        const max = Math.min(getProductById(l.id)?.stock ?? 0, 10);
        const q = Math.min(Math.max(qty, 0), max);
        return q === 0 ? [] : [{ ...l, qty: q }];
      })
    );
  }, []);

  const remove = useCallback((key: string) => setLines((prev) => prev.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);
  const toggleWish = useCallback(
    (id: string) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
    []
  );

  const value = useMemo<Store>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + (getProductById(l.id)?.price ?? 0) * l.qty, 0);
    return { ready, lines, count, subtotal, add, setQty, remove, clear, wishlist, toggleWish, drawerOpen, setDrawerOpen };
  }, [ready, lines, wishlist, drawerOpen, add, setQty, remove, clear, toggleWish]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}
