"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "./StoreProvider";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from "./Icons";
import { money, site } from "@/lib/site";

const nav = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop?category=women", label: "Women" },
  { href: "/shop?category=men", label: "Men" },
  { href: "/shop?category=outerwear", label: "Outerwear" },
  { href: "/shop?category=essentials", label: "Essentials" },
  { href: "/shop?category=asia", label: "Asia" },
  { href: "/about", label: "Our story" },
];

export default function Header() {
  const { count, wishlist, setDrawerOpen, ready } = useStore();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();
  const [me, setMe] = useState<{ name: string } | null>(null);

  useEffect(() => {
    const load = () => fetch("/api/me").then((r) => r.json()).then((d) => setMe(d.user)).catch(() => {});
    load();
    window.addEventListener("asal-auth", load);
    return () => window.removeEventListener("asal-auth", load);
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSearch(false);
    setMenu(false);
    router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b border-line">
      <p className="bg-ink text-white text-center text-xs sm:text-sm py-2 px-4 tracking-wide">
        Free shipping across Canada on orders over {money(site.freeShippingOver)} · {site.returnDays}-day returns
      </p>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 sm:h-20 flex items-center gap-4">
        <button className="lg:hidden -ml-2 p-2" aria-label="Open menu" onClick={() => setMenu(true)}>
          <MenuIcon />
        </button>
        <Link href="/" aria-label="ASAL home" className="shrink-0">
          <Image src="/asal-logo-dark.png" alt="ASAL" width={1200} height={439} unoptimized priority className="h-9 sm:h-11 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden lg:flex items-center gap-7 ml-10 text-[15px]">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-tan-dark transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button className="p-2.5" aria-label="Search" onClick={() => setSearch((s) => !s)}>
            <SearchIcon />
          </button>
          <Link href="/account" className="p-2.5 flex items-center gap-1.5" aria-label={me ? `My account, ${me.name}` : "Sign in"}>
            <UserIcon />
            <span className="hidden xl:inline text-sm">{me ? me.name.split(" ")[0] : "Sign in"}</span>
          </Link>
          <Link href="/wishlist" className="p-2.5 relative" aria-label={`Wishlist, ${wishlist.length} items`}>
            <HeartIcon />
            {ready && wishlist.length > 0 && (
              <span className="absolute top-1 right-1 size-4 rounded-full bg-tan text-ink text-[10px] grid place-items-center font-semibold">
                {wishlist.length}
              </span>
            )}
          </Link>
          <button className="p-2.5 relative" aria-label={`Cart, ${count} items`} onClick={() => setDrawerOpen(true)}>
            <BagIcon />
            {ready && count > 0 && (
              <span className="absolute top-1 right-1 size-4 rounded-full bg-ink text-white text-[10px] grid place-items-center font-semibold">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {search && (
        <form onSubmit={submit} className="border-t border-line bg-paper" role="search">
          <div className="mx-auto max-w-3xl px-4 py-4 flex gap-3">
            <label htmlFor="site-search" className="sr-only">Search products</label>
            <input id="site-search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search hoodies, coats, tees…" className="field" />
            <button className="btn btn-dark">Search</button>
          </div>
        </form>
      )}

      {menu && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMenu(false)} />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm bg-paper p-6 flex flex-col gap-6 overflow-y-auto">
            <div className="flex items-center justify-between">
              <Image src="/asal-logo-dark.png" alt="ASAL" width={1200} height={439} unoptimized className="h-9 w-auto" />
              <button aria-label="Close menu" onClick={() => setMenu(false)} className="p-2 -mr-2"><CloseIcon /></button>
            </div>
            <form onSubmit={submit} role="search" className="flex gap-2">
              <label htmlFor="m-search" className="sr-only">Search products</label>
              <input id="m-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="field" />
            </form>
            <nav aria-label="Mobile" className="flex flex-col text-lg">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className="py-3 border-b border-line">
                  {n.label}
                </Link>
              ))}
              <Link href="/account" onClick={() => setMenu(false)} className="py-3 border-b border-line">{me ? "My account" : "Sign in / Create account"}</Link>
              <Link href="/track" onClick={() => setMenu(false)} className="py-3 border-b border-line">Track your order</Link>
              <Link href="/faq" onClick={() => setMenu(false)} className="py-3 border-b border-line">Help & FAQ</Link>
              <Link href="/contact" onClick={() => setMenu(false)} className="py-3 border-b border-line">Contact</Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
