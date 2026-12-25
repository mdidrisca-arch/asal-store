import Image from "next/image";
import Link from "next/link";
import { categories, heroImage, origins, products, storyImage } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import { LeafIcon, LockIcon, ReturnIcon, TruckIcon } from "@/components/Icons";
import { money, site } from "@/lib/site";

export default function Home() {
  // Pick products for each home page row by slug (edit these lists to change what shows)
  const pick = (slugs: string[]) => slugs.map((s) => products.find((p) => p.slug === s)).filter((p) => !!p);
  const best = pick(["sky-blue-bridal-htamein", "oat-relaxed-hoodie", "embroidered-beige-open-abaya", "camel-trench-coat"]);
  const fresh = pick(["rose-gold-sharara-suit", "wool-blend-car-coat", "gold-jacquard-panjabi", "linen-blend-blazer"]);
  const asia = pick([
    "blush-gold-bridal-htamein", "navy-embroidered-anarkali", "chocolate-panjabi", "chocolate-crepe-abaya",
    "ivory-gold-taikpon-set", "magenta-silk-saree", "white-sequin-anarkali", "emerald-acheik-htamein",
  ]);

  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[78vh] min-h-[520px] max-h-[820px]">
          <Image src={heroImage} alt="ASAL coats on a rail" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </div>
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto max-w-7xl w-full px-4 sm:px-6">
            <div className="max-w-xl text-white">
              <p className="text-sm tracking-[0.2em] uppercase text-tan mb-5">The winter edit</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] mb-6">Wear what&apos;s real.</h1>
              <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-9 text-balance">
                Built to outlast the trend cycle.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/shop" className="btn btn-light">Shop the collection</Link>
                <Link href="/shop?category=outerwear" className="btn border-[1.5px] border-white text-white hover:bg-white hover:text-ink">Shop outerwear</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="border-b border-line bg-white">
        <ul className="mx-auto max-w-7xl px-4 sm:px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <li className="flex items-center gap-3"><TruckIcon className="size-6 text-tan-dark shrink-0" /> Free shipping over {money(site.freeShippingOver)}</li>
          <li className="flex items-center gap-3"><ReturnIcon className="size-6 text-tan-dark shrink-0" /> {site.returnDays}-day easy returns</li>
          <li className="flex items-center gap-3"><LockIcon className="size-6 text-tan-dark shrink-0" /> Secure card payments</li>
          <li className="flex items-center gap-3"><LeafIcon className="size-6 text-tan-dark shrink-0" /> Natural, lasting fabrics</li>
        </ul>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-20">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow mb-2">Shop by category</p>
            <h2 className="text-3xl sm:text-4xl font-medium">Find your fit</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {categories.map((c) => (
            <Link key={c.slug} href={`/shop?category=${c.slug}`} className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-sand">
              <Image src={c.image} alt="" fill sizes="(max-width: 1024px) 50vw, 20vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <div className="absolute bottom-0 p-5 text-white">
                <h3 className="text-2xl font-medium">{c.name}</h3>
                <p className="text-sm text-white/85">{c.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-20">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow mb-2">Most popular</p>
            <h2 className="text-3xl sm:text-4xl font-medium">Best sellers</h2>
          </div>
          <Link href="/shop?sort=popular" className="underline underline-offset-4 shrink-0">View all</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
          {best.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      {/* Asia */}
      <section className="mt-24 bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-tan mb-3">The Asia Collection</p>
              <h2 className="text-3xl sm:text-5xl font-medium mb-4 leading-tight">Where we come from, made to last.</h2>
              <p className="text-white/75 text-lg leading-relaxed">Traditional dress from Myanmar, Pakistan, Bangladesh, the Arab world and India, cut with the same care as everything we make.</p>
            </div>
            <Link href="/shop?category=asia" className="btn btn-light shrink-0">Shop Asia</Link>
          </div>
          <div className="flex flex-wrap gap-2 mb-10">
            {origins.map((o) => (
              <Link key={o.name} href={`/shop?category=asia&origin=${o.name}`} className="rounded-full border border-white/30 px-4 py-2 text-sm hover:bg-white hover:text-ink transition-colors">
                {o.label}
              </Link>
            ))}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10 [&_h3]:text-white [&_p]:text-white/85 [&_.eyebrow]:text-tan">
            {asia.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center bg-sand rounded-3xl overflow-hidden">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px]">
            <Image src={storyImage} alt="Shirts hanging in the ASAL studio" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="p-8 sm:p-12 lg:pl-0">
            <p className="eyebrow mb-3">Our story</p>
            <h2 className="text-3xl sm:text-4xl font-medium mb-6 leading-tight">Original by name, honest by nature.</h2>
            <p className="text-muted text-lg leading-relaxed mb-4">
              ASAL started with a simple idea: buy less, choose better. Every piece is designed in small runs, in colours drawn from earth, sand and stone.
            </p>
            <p className="text-muted text-lg leading-relaxed mb-8">
              We pick fabrics that soften with time and cuts that work for real life, from a Canadian winter to a summer evening.
            </p>
            <Link href="/about" className="btn btn-dark">Read our story</Link>
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-24">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow mb-2">Just landed</p>
            <h2 className="text-3xl sm:text-4xl font-medium">New arrivals</h2>
          </div>
          <Link href="/shop?sort=new" className="underline underline-offset-4 shrink-0">View all</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
          {fresh.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 pt-24 text-center">
        <p className="eyebrow mb-3">The ASAL list</p>
        <h2 className="text-3xl sm:text-4xl font-medium mb-4">10% off your first order</h2>
        <p className="text-muted mb-8">New drops, restocks and stories from the studio. No spam, unsubscribe anytime.</p>
        <div className="max-w-lg mx-auto text-left"><Newsletter /></div>
      </section>
    </>
  );
}
