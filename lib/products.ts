// ─────────────────────────────────────────────────────────────
// ASAL product catalog
// Edit this file to add, remove or change products.
// Prices are in cents (CAD): 8900 = $89.00
// Photos: swap the Unsplash links for your own product photos
// (put files in /public/products and use "/products/name.jpg").
// ─────────────────────────────────────────────────────────────

export type Category = "women" | "men" | "outerwear" | "essentials";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number; // cents
  compareAt?: number; // original price, shows a sale tag
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  stock: number; // units left; 0 = sold out
  isNew?: boolean;
  bestseller?: boolean;
  description: string;
  details: string[];
};

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=75`;

export const categories: { slug: Category; name: string; blurb: string; image: string }[] = [
  { slug: "women", name: "Women", blurb: "Soft tailoring, easy layers", image: u("photo-1543270122-2b8544b8a4de") },
  { slug: "men", name: "Men", blurb: "Clean basics, relaxed fits", image: u("photo-1622131527801-78b144aa7f2c") },
  { slug: "outerwear", name: "Outerwear", blurb: "Coats for Canadian seasons", image: u("photo-1604882767135-b41fac508fff") },
  { slug: "essentials", name: "Essentials", blurb: "The everyday pieces", image: u("photo-1546314065-565eec68f489") },
];

export const products: Product[] = [
  {
    id: "asal-001",
    slug: "oat-relaxed-hoodie",
    name: "Oat Relaxed Hoodie",
    category: "men",
    price: 8900,
    images: [u("photo-1622131527801-78b144aa7f2c"), u("photo-1546314065-565eec68f489")],
    colors: [{ name: "Oat", hex: "#D8C8AE" }, { name: "Stone", hex: "#9C978F" }, { name: "Ink", hex: "#1E1B18" }],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 42,
    bestseller: true,
    description: "A heavyweight brushed-fleece hoodie with a relaxed drop shoulder. Warm without the bulk, and soft from the first wear.",
    details: ["400 gsm cotton fleece", "Relaxed fit, true to size", "Double-lined hood", "Machine wash cold"],
  },
  {
    id: "asal-002",
    slug: "everyday-crew-tee",
    name: "Everyday Crew Tee",
    category: "essentials",
    price: 3500,
    images: [u("photo-1564859228273-274232fdb516"), u("photo-1602107525858-2de7d7cf21b3")],
    colors: [{ name: "White", hex: "#F7F5F0" }, { name: "Sand", hex: "#CDBFA6" }, { name: "Black", hex: "#141414" }],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 120,
    bestseller: true,
    description: "The tee you reach for every morning. Midweight combed cotton with a clean crew neck that keeps its shape.",
    details: ["220 gsm combed cotton", "Regular fit", "Pre-shrunk", "Machine wash cold"],
  },
  {
    id: "asal-003",
    slug: "camel-trench-coat",
    name: "Camel Trench Coat",
    category: "outerwear",
    price: 22900,
    images: [u("photo-1724709972210-4beb408de580"), u("photo-1604882767135-b41fac508fff")],
    colors: [{ name: "Camel", hex: "#B89668" }, { name: "Black", hex: "#141414" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 14,
    isNew: true,
    bestseller: true,
    description: "A classic double-breasted trench in a water-resistant cotton blend, with a removable belt and storm flap.",
    details: ["Water-resistant cotton blend", "Fully lined", "Removable belt", "Dry clean only"],
  },
  {
    id: "asal-004",
    slug: "soft-wool-coat",
    name: "Soft Wool Coat",
    category: "women",
    price: 19900,
    compareAt: 24900,
    images: [u("photo-1543270122-2b8544b8a4de")],
    colors: [{ name: "Oat", hex: "#D8C8AE" }, { name: "Camel", hex: "#B89668" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 9,
    description: "An easy, unstructured coat in a soft wool blend. Long enough to cover a sweater, light enough for spring.",
    details: ["60% wool, 40% recycled polyester", "Relaxed fit", "Side pockets", "Dry clean only"],
  },
  {
    id: "asal-005",
    slug: "linen-blend-blazer",
    name: "Linen-Blend Blazer",
    category: "women",
    price: 15900,
    images: [u("photo-1559127452-829071a09516")],
    colors: [{ name: "Sand", hex: "#CDBFA6" }, { name: "Ivory", hex: "#EFE9DD" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 18,
    isNew: true,
    description: "A relaxed single-breasted blazer in breathable linen blend. Wear it over a tee or a dress.",
    details: ["55% linen, 45% viscose", "Half-lined", "Two flap pockets", "Dry clean recommended"],
  },
  {
    id: "asal-006",
    slug: "ivory-tailored-blazer",
    name: "Ivory Tailored Blazer",
    category: "women",
    price: 17900,
    images: [u("photo-1618491609764-0dc04604a02a")],
    colors: [{ name: "Ivory", hex: "#EFE9DD" }],
    sizes: ["XS", "S", "M", "L"],
    stock: 0,
    description: "Sharp shoulders, a nipped waist and a crisp ivory twill. Our most-asked-for piece, back soon.",
    details: ["Cotton twill", "Tailored fit", "Fully lined", "Dry clean only"],
  },
  {
    id: "asal-007",
    slug: "heather-crewneck-sweatshirt",
    name: "Heather Crewneck Sweatshirt",
    category: "essentials",
    price: 6900,
    compareAt: 7900,
    images: [u("photo-1570750025801-e2d9c487cf54")],
    colors: [{ name: "Heather Grey", hex: "#A7A39C" }, { name: "Oat", hex: "#D8C8AE" }],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 37,
    bestseller: true,
    description: "Loopback cotton crewneck with ribbed cuffs and hem. The layer you'll live in from October to April.",
    details: ["340 gsm loopback cotton", "Regular fit", "Ribbed trims", "Machine wash cold"],
  },
  {
    id: "asal-008",
    slug: "classic-white-tee",
    name: "Classic White Tee",
    category: "men",
    price: 3200,
    images: [u("photo-1602107525858-2de7d7cf21b3")],
    colors: [{ name: "White", hex: "#F7F5F0" }, { name: "Black", hex: "#141414" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 64,
    isNew: true,
    description: "A slightly boxy white tee with a dropped shoulder, cut from organic cotton jersey.",
    details: ["Organic cotton", "Boxy fit", "Pre-shrunk", "Machine wash cold"],
  },
  {
    id: "asal-009",
    slug: "everyday-overshirt",
    name: "Everyday Overshirt",
    category: "outerwear",
    price: 9900,
    images: [u("photo-1546314065-565eec68f489")],
    colors: [{ name: "Tobacco", hex: "#8A6A48" }, { name: "Olive", hex: "#6B6B4E" }],
    sizes: ["S", "M", "L", "XL"],
    stock: 22,
    description: "A brushed cotton overshirt that works as a shirt or a light jacket. Two chest pockets, corozo buttons.",
    details: ["Brushed cotton twill", "Relaxed fit", "Chest pockets", "Machine wash cold"],
  },
  {
    id: "asal-010",
    slug: "wool-blend-car-coat",
    name: "Wool-Blend Car Coat",
    category: "outerwear",
    price: 24900,
    images: [u("photo-1604882767135-b41fac508fff")],
    colors: [{ name: "Brown", hex: "#6E5843" }, { name: "Cream", hex: "#EDE6D8" }],
    sizes: ["S", "M", "L", "XL"],
    stock: 6,
    isNew: true,
    description: "A hip-length car coat in a dense wool blend, with a cream shearling-look collar for colder days.",
    details: ["70% wool blend", "Regular fit", "Quilted lining", "Dry clean only"],
  },
];

export const heroImage = u("photo-1604882767135-b41fac508fff").replace("w=1000", "w=1800");
export const storyImage = u("photo-1546314065-565eec68f489");

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function relatedProducts(p: Product, n = 4) {
  return products.filter((x) => x.id !== p.id && x.category === p.category).concat(
    products.filter((x) => x.id !== p.id && x.category !== p.category)
  ).slice(0, n);
}
