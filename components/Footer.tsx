import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import Newsletter from "./Newsletter";
import PaymentBadges from "./PaymentBadges";

const cols = [
  { title: "Shop", links: [["Shop all", "/shop"], ["Women", "/shop?category=women"], ["Men", "/shop?category=men"], ["Outerwear", "/shop?category=outerwear"], ["Asia", "/shop?category=asia"], ["Sale", "/shop?sale=1"]] },
  { title: "Help", links: [["Track your order", "/track"], ["My account", "/account"], ["FAQ", "/faq"], ["Shipping & returns", "/shipping-returns"], ["Size guide", "/size-guide"], ["Contact us", "/contact"]] },
  { title: "ASAL", links: [["Our story", "/about"], ["Privacy policy", "/privacy"], ["Terms of service", "/terms"]] },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 grid gap-12 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <Image src="/asal-logo-full.png" alt="ASAL, Wear what's real." width={1200} height={549} unoptimized className="h-24 w-auto mb-6" />
          <p className="text-white/75 leading-relaxed mb-6">Considered clothing in natural tones, made to last, from {site.location}.</p>
          <Newsletter dark />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="text-sm tracking-[0.15em] uppercase text-tan mb-4">{c.title}</h3>
              <ul className="space-y-3 text-white/80">
                {c.links.map(([label, href]) => (
                  <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 flex flex-col md:flex-row gap-4 items-center justify-between text-sm text-white/65">
          <p>© {new Date().getFullYear()} ASAL. All rights reserved.</p>
          <div className="flex gap-5">
            <a href={site.instagram} className="hover:text-white">Instagram</a>
            <a href={site.facebook} className="hover:text-white">Facebook</a>
            <a href={site.tiktok} className="hover:text-white">TikTok</a>
          </div>
          <PaymentBadges />
        </div>
      </div>
    </footer>
  );
}
