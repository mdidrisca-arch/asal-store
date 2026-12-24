// ─────────────────────────────────────────────────────────────
// ASAL product catalog
// Edit this file to add, remove or change products.
// Prices are in cents (CAD): 8900 = $89.00
// Photos: swap the Unsplash links for your own product photos
// (put files in /public/products and use "/products/name.jpg").
// ─────────────────────────────────────────────────────────────

export type Category = "women" | "men" | "outerwear" | "essentials" | "heritage";

export type Origin = "Myanmar" | "Pakistan" | "Bangladesh" | "Arabia" | "India";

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
  origin?: Origin; // for the Heritage collection
  bestseller?: boolean;
  description: string;
  details: string[];
};

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=75`;
const px = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1000`;

export const categories: { slug: Category; name: string; blurb: string; image: string }[] = [
  { slug: "women", name: "Women", blurb: "Soft tailoring, easy layers", image: u("photo-1543270122-2b8544b8a4de") },
  { slug: "men", name: "Men", blurb: "Clean basics, relaxed fits", image: u("photo-1622131527801-78b144aa7f2c") },
  { slug: "outerwear", name: "Outerwear", blurb: "Coats for Canadian seasons", image: u("photo-1604882767135-b41fac508fff") },
  { slug: "essentials", name: "Essentials", blurb: "The everyday pieces", image: u("photo-1546314065-565eec68f489") },
  { slug: "heritage", name: "Heritage", blurb: "Traditional dress, made to last", image: u("photo-1760083545495-b297b1690672") },
];

export const origins: { name: Origin; label: string }[] = [
  { name: "Myanmar", label: "Burmese" },
  { name: "Pakistan", label: "Pakistani" },
  { name: "Bangladesh", label: "Bangladeshi" },
  { name: "Arabia", label: "Arabic" },
  { name: "India", label: "Indian" },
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
  // ── Heritage collection ─────────────────────────────────────
  {
    id: "asal-011",
    slug: "silk-htamein-set",
    name: "Silk Htamein Set",
    category: "heritage",
    origin: "Myanmar",
    price: 14900,
    images: [px("36619983")],
    colors: [{ name: "Ivory Gold", hex: "#E9DFC7" }, { name: "Rose", hex: "#C98B86" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 8,
    isNew: true,
    description: "A Burmese htamein wrap skirt in woven silk, paired with a fitted eingyi blouse. Made for weddings, Thingyan and every celebration in between.",
    details: ["Woven silk blend", "Wrap skirt with matching blouse", "Hand-finished hem", "Dry clean only"],
  },
  {
    id: "asal-012",
    slug: "velvet-shalwar-kameez",
    name: "Embroidered Velvet Shalwar Kameez",
    category: "heritage",
    origin: "Pakistan",
    price: 16900,
    images: [u("photo-1756483510820-4b9302a27556")],
    colors: [{ name: "Royal Blue", hex: "#2E3F7F" }, { name: "Emerald", hex: "#2F5D50" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 10,
    isNew: true,
    description: "A rich velvet kameez with hand-embroidered neckline and sleeves, worn with a straight shalwar and a sheer dupatta. Made for Eid, mehndi and winter weddings.",
    details: ["Velvet kameez, cotton shalwar", "Hand embroidery", "Includes dupatta", "Dry clean only"],
  },
  {
    id: "asal-013",
    slug: "classic-panjabi",
    name: "Classic Cotton Panjabi",
    category: "heritage",
    origin: "Bangladesh",
    price: 7900,
    images: [u("photo-1785613590026-6beec884b0a3")],
    colors: [{ name: "White", hex: "#F7F5F0" }, { name: "Sand", hex: "#CDBFA6" }, { name: "Navy", hex: "#22304A" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 30,
    bestseller: true,
    description: "The panjabi every Bangladeshi wardrobe needs: soft cotton, a clean band collar and a relaxed length. Right for Eid, Pohela Boishakh and Friday prayers.",
    details: ["Breathable cotton", "Band collar, side pockets", "Relaxed fit", "Machine wash cold"],
  },
  {
    id: "asal-014",
    slug: "handloom-cotton-saree",
    name: "Handloom Cotton Saree",
    category: "heritage",
    origin: "Bangladesh",
    price: 12900,
    images: [u("photo-1584637914254-3daed3906dfa")],
    colors: [{ name: "Pink & Green", hex: "#D6457A" }, { name: "Red & Gold", hex: "#A3412A" }],
    sizes: ["One size"],
    stock: 12,
    description: "A six-yard handloom cotton saree with a woven contrast border, inspired by the weaving traditions of Sonargaon. Comes with an unstitched blouse piece.",
    details: ["Handloom cotton", "6 yards with blouse piece", "Woven border", "Gentle hand wash"],
  },
  {
    id: "asal-015",
    slug: "embroidered-beige-abaya",
    name: "Embroidered Beige Abaya",
    category: "heritage",
    origin: "Arabia",
    price: 15900,
    images: [u("photo-1760083545495-b297b1690672")],
    colors: [{ name: "Beige", hex: "#D8C8AE" }, { name: "Black", hex: "#141414" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 15,
    isNew: true,
    bestseller: true,
    description: "A flowing open-front abaya in soft crepe, finished with tonal embroidery at the sleeves. Elegant for every day, special enough for Eid.",
    details: ["Soft crepe", "Open front with tie", "Tonal embroidery", "Hand wash cold"],
  },
  {
    id: "asal-016",
    slug: "classic-white-thobe",
    name: "Classic White Thobe",
    category: "heritage",
    origin: "Arabia",
    price: 9900,
    images: [u("photo-1616147147027-60d49d3582c4")],
    colors: [{ name: "White", hex: "#F7F5F0" }, { name: "Stone", hex: "#BDB6AA" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 25,
    description: "A crisp, full-length thobe with a classic collar and concealed placket, cut from a cool, easy-care cotton blend.",
    details: ["Cotton-poly blend", "Concealed button placket", "Side pockets", "Machine wash cold"],
  },
  {
    id: "asal-017",
    slug: "peach-lehenga-floral-jacket",
    name: "Peach Lehenga with Floral Jacket",
    category: "heritage",
    origin: "India",
    price: 24900,
    images: [u("photo-1756483510831-34a18c266b93")],
    colors: [{ name: "Peach", hex: "#E8B9A0" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 5,
    isNew: true,
    description: "A flared peach lehenga with a matching blouse and a floral-print jacket layered on top. Made for sangeet nights and wedding season.",
    details: ["Georgette lehenga with lining", "Blouse and floral jacket included", "Adjustable waist tie", "Dry clean only"],
  },
  {
    id: "asal-018",
    slug: "red-cotton-kurta-set",
    name: "Red Cotton Kurta Set",
    category: "heritage",
    origin: "India",
    price: 8900,
    images: [u("photo-1759840278381-bf7d5e332050")],
    colors: [{ name: "Red", hex: "#A3412A" }, { name: "Mustard", hex: "#C9A23B" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 20,
    description: "An easy straight-cut cotton kurta with matching pants and a floral printed dupatta. Light enough for summer, festive enough for Diwali.",
    details: ["Pure cotton", "Kurta, pants and dupatta", "Straight fit", "Machine wash cold"],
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
