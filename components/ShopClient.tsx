"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { categories, origins, products } from "@/lib/products";
import ProductCard from "./ProductCard";
import { CloseIcon } from "./Icons";

const sorts = [
  { v: "featured", label: "Featured" },
  { v: "new", label: "Newest" },
  { v: "popular", label: "Best selling" },
  { v: "price-asc", label: "Price: low to high" },
  { v: "price-desc", label: "Price: high to low" },
];
const allSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const allColors = Array.from(new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values());
const prices = [
  { v: "0-50", label: "Under $50", min: 0, max: 5000 },
  { v: "50-100", label: "$50 to $100", min: 5000, max: 10000 },
  { v: "100-200", label: "$100 to $200", min: 10000, max: 20000 },
  { v: "200+", label: "Over $200", min: 20000, max: Infinity },
];

export default function ShopClient() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = sp.get("category") || "";
  const q = sp.get("q") || "";
  const sort = sp.get("sort") || "featured";
  const size = sp.get("size") || "";
  const color = sp.get("color") || "";
  const price = sp.get("price") || "";
  const sale = sp.get("sale") === "1";
  const inStock = sp.get("stock") === "1";
  const origin = sp.get("origin") || "";

  function set(key: string, value: string) {
    const next = new URLSearchParams(sp.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  }

  const list = useMemo(() => {
    let r = products.slice();
    if (category) r = r.filter((p) => p.category === category);
    if (q) {
      const t = q.toLowerCase();
      r = r.filter((p) => `${p.name} ${p.description} ${p.category} ${p.colors.map((c) => c.name).join(" ")}`.toLowerCase().includes(t));
    }
    if (origin) r = r.filter((p) => p.origin === origin);
    if (size) r = r.filter((p) => p.sizes.includes(size));
    if (color) r = r.filter((p) => p.colors.some((c) => c.name === color));
    if (price) {
      const pr = prices.find((x) => x.v === price);
      if (pr) r = r.filter((p) => p.price >= pr.min && p.price < pr.max);
    }
    if (sale) r = r.filter((p) => p.compareAt);
    if (inStock) r = r.filter((p) => p.stock > 0);
    if (sort === "price-asc") r.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") r.sort((a, b) => b.price - a.price);
    if (sort === "new") r.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    if (sort === "popular") r.sort((a, b) => Number(!!b.bestseller) - Number(!!a.bestseller));
    return r;
  }, [category, q, origin, size, color, price, sale, inStock, sort]);

  const originLabel = origins.find((o) => o.name === origin)?.label;
  const title = q ? `Results for “${q}”` : originLabel ? `${originLabel} heritage` : categories.find((c) => c.slug === category)?.name ?? (sale ? "Sale" : "Shop all");
  const active = [
    category && { k: "category", label: categories.find((c) => c.slug === category)?.name },
    q && { k: "q", label: `“${q}”` },
    origin && { k: "origin", label: origins.find((o) => o.name === origin)?.label },
    size && { k: "size", label: `Size ${size}` },
    color && { k: "color", label: color },
    price && { k: "price", label: prices.find((p) => p.v === price)?.label },
    sale && { k: "sale", label: "On sale" },
    inStock && { k: "stock", label: "In stock" },
  ].filter(Boolean) as { k: string; label: string }[];

  const filters = (
    <div className="space-y-8">
      <fieldset>
        <legend className="font-medium mb-3">Category</legend>
        <div className="flex flex-col gap-1">
          {[{ slug: "", name: "All" }, ...categories].map((c) => (
            <button key={c.slug} onClick={() => set("category", c.slug)} aria-pressed={category === c.slug} className={`text-left py-1.5 ${category === c.slug ? "font-semibold" : "text-muted hover:text-ink"}`}>
              {c.name}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-medium mb-3">Heritage origin</legend>
        <div className="flex flex-col gap-1">
          {origins.map((o) => (
            <button key={o.name} onClick={() => set("origin", origin === o.name ? "" : o.name)} aria-pressed={origin === o.name} className={`text-left py-1.5 ${origin === o.name ? "font-semibold" : "text-muted hover:text-ink"}`}>
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-medium mb-3">Size</legend>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((s) => (
            <button key={s} onClick={() => set("size", size === s ? "" : s)} aria-pressed={size === s} className={`min-w-11 h-11 px-2 rounded-lg border text-sm ${size === s ? "bg-ink text-white border-ink" : "border-[#c9c1b4] bg-white hover:border-ink"}`}>
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-medium mb-3">Colour</legend>
        <div className="flex flex-wrap gap-2">
          {allColors.map((c) => (
            <button key={c.name} onClick={() => set("color", color === c.name ? "" : c.name)} aria-pressed={color === c.name} aria-label={c.name} title={c.name} className={`size-11 rounded-full grid place-items-center border-2 ${color === c.name ? "border-ink" : "border-transparent"}`}>
              <span className="size-8 rounded-full border border-black/15" style={{ background: c.hex }} />
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-medium mb-3">Price</legend>
        <div className="flex flex-col gap-1">
          {prices.map((p) => (
            <button key={p.v} onClick={() => set("price", price === p.v ? "" : p.v)} aria-pressed={price === p.v} className={`text-left py-1.5 ${price === p.v ? "font-semibold" : "text-muted hover:text-ink"}`}>
              {p.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="space-y-3">
        <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="size-5 accent-ink" checked={sale} onChange={(e) => set("sale", e.target.checked ? "1" : "")} /> On sale</label>
        <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="size-5 accent-ink" checked={inStock} onChange={(e) => set("stock", e.target.checked ? "1" : "")} /> In stock only</label>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-medium">{title}</h1>
        <p className="text-muted mt-2">{list.length} {list.length === 1 ? "product" : "products"}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-8 pb-6 border-b border-line">
        <button onClick={() => setFiltersOpen(true)} className="lg:hidden btn btn-outline min-h-11 px-5">Filters</button>
        {active.map((a) => (
          <button key={a.k} onClick={() => set(a.k, "")} className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3.5 py-2 text-sm hover:bg-line" aria-label={`Remove filter ${a.label}`}>
            {a.label} <CloseIcon className="size-4" />
          </button>
        ))}
        {active.length > 0 && <button onClick={() => router.replace(pathname)} className="text-sm underline">Clear all</button>}
        <div className="ml-auto flex items-center gap-2">
          <label htmlFor="sort" className="text-sm text-muted whitespace-nowrap">Sort by</label>
          <select id="sort" value={sort} onChange={(e) => set("sort", e.target.value === "featured" ? "" : e.target.value)} className="field w-auto min-h-11 pr-8">
            {sorts.map((s) => <option key={s.v} value={s.v}>{s.label}</option>)}
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-10">
        <aside className="hidden lg:block" aria-label="Filters">{filters}</aside>
        <div>
          {list.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-xl mb-2">No products match those filters.</p>
              <button onClick={() => router.replace(pathname)} className="underline">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-10">
              {list.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm bg-paper p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-medium">Filters</h2>
              <button aria-label="Close filters" onClick={() => setFiltersOpen(false)} className="p-2 -mr-2"><CloseIcon /></button>
            </div>
            {filters}
            <button onClick={() => setFiltersOpen(false)} className="btn btn-dark w-full mt-8">Show {list.length} products</button>
          </div>
        </div>
      )}
    </div>
  );
}
