// ─────────────────────────────────────────────────────────────
// ASAL product catalog
// Edit this file to add, remove or change products.
// Prices are in cents (CAD): 8900 = $89.00
// Photos: swap the Unsplash links for your own product photos
// (put files in /public/products and use "/products/name.jpg").
// ─────────────────────────────────────────────────────────────

export type Category = "women" | "men" | "outerwear" | "essentials" | "asia";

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
  origin?: Origin; // for the Asia collection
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
  { slug: "asia", name: "Asia", blurb: "Traditional dress from across Asia", image: "/products/asia/sky-blue-bridal-htamein-2.jpg" },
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
  // ── Asia collection (preview photos: replace with your own before launch) ──
  {"id": "asal-100", "slug": "sky-blue-bridal-htamein", "name": "Sky Blue Bridal Htamein Set", "category": "asia", "origin": "Myanmar", "price": 34900, "images": ["/products/asia/sky-blue-bridal-htamein-1.jpg", "/products/asia/sky-blue-bridal-htamein-2.jpg"], "colors": [{"name": "Sky Blue", "hex": "#A9C3DD"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 4, "isNew": true, "bestseller": true, "description": "A Burmese bridal htamein in pale sky blue, with a wave-woven skirt, a sheer embroidered blouse and a flowing tulle shawl scattered with blossoms.", "details": ["Woven silk htamein with satin train", "Sheer embroidered blouse", "Tulle shawl with floral appliqué", "Dry clean only"]},
  {"id": "asal-101", "slug": "rose-gold-sharara-suit", "name": "Rose Gold Sharara Suit", "category": "asia", "origin": "Pakistan", "price": 22900, "images": ["/products/asia/rose-gold-sharara-suit-1.jpg"], "colors": [{"name": "Rose", "hex": "#C98A82"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 6, "isNew": true, "description": "A dusty rose organza kurta with gold embroidery and a fringed hem, worn over a full crinkled sharara with a velvet-edged dupatta.", "details": ["Organza kurta, chiffon sharara", "Hand-finished gold embroidery", "Dupatta with velvet border", "Dry clean only"]},
  {"id": "asal-102", "slug": "chocolate-panjabi", "name": "Chocolate Pinstripe Panjabi", "category": "asia", "origin": "Bangladesh", "price": 8900, "images": ["/products/asia/chocolate-panjabi-1.jpg"], "colors": [{"name": "Chocolate", "hex": "#5A3B2E"}], "sizes": ["S", "M", "L", "XL", "XXL"], "stock": 18, "bestseller": true, "description": "A rich chocolate panjabi in a fine self-stripe weave, with a band collar and covered placket. Easy elegance for Eid and evening events.", "details": ["Cotton blend with self-stripe", "Band collar, concealed placket", "Regular fit", "Machine wash cold"]},
  {"id": "asal-103", "slug": "embroidered-beige-open-abaya", "name": "Embroidered Beige Open Abaya", "category": "asia", "origin": "Arabia", "price": 15900, "images": ["/products/asia/embroidered-beige-open-abaya-1.jpg"], "colors": [{"name": "Beige", "hex": "#E6D5C3"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 12, "bestseller": true, "description": "A flowing open-front abaya in soft beige crepe, edged with floral embroidery down the front and on the wide sleeves.", "details": ["Soft crepe", "Open front", "Floral embroidered trim", "Hand wash cold"]},
  {"id": "asal-104", "slug": "blush-gold-bridal-htamein", "name": "Blush Gold Bridal Htamein Set", "category": "asia", "origin": "Myanmar", "price": 37900, "images": ["/products/asia/blush-gold-bridal-htamein-1.jpg", "/products/asia/blush-gold-bridal-htamein-2.jpg"], "colors": [{"name": "Blush Gold", "hex": "#E8C4B0"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 3, "isNew": true, "description": "A blush htamein heavy with gold beadwork, paired with a lace peplum blouse and a fringed beaded shawl. Made for the wedding day.", "details": ["Beaded htamein with train", "Lace peplum blouse", "Fringed beaded shawl", "Dry clean only"]},
  {"id": "asal-105", "slug": "navy-embroidered-anarkali", "name": "Midnight Embroidered Anarkali", "category": "asia", "origin": "Pakistan", "price": 27900, "images": ["/products/asia/navy-embroidered-anarkali-1.jpg"], "colors": [{"name": "Midnight Navy", "hex": "#1F2A4D"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 5, "description": "A floor-length navy anarkali covered in sequin and thread embroidery, with sheer sleeves and a matching embellished dupatta.", "details": ["Net and chiffon", "Sequin and thread embroidery", "Includes dupatta", "Dry clean only"]},
  {"id": "asal-106", "slug": "ivory-gold-taikpon-set", "name": "Ivory Gold Taikpon Wedding Set", "category": "asia", "origin": "Myanmar", "price": 29900, "images": ["/products/asia/ivory-gold-taikpon-set-1.jpg"], "colors": [{"name": "Ivory Gold", "hex": "#EFE3C8"}], "sizes": ["S", "M", "L", "XL", "XXL"], "stock": 5, "isNew": true, "description": "A men's Burmese wedding set: an ivory brocade taikpon jacket with knotted buttons, a mandarin-collar shirt and a gold-woven silk paso.", "details": ["Brocade taikpon jacket", "Cotton mandarin-collar shirt", "Woven silk paso", "Dry clean only"]},
  {"id": "asal-107", "slug": "white-embroidered-kameez-shalwar", "name": "White Embroidered Kameez Shalwar", "category": "asia", "origin": "Pakistan", "price": 11900, "images": ["/products/asia/white-embroidered-kameez-shalwar-1.jpg"], "colors": [{"name": "White", "hex": "#F7F5F0"}], "sizes": ["S", "M", "L", "XL", "XXL"], "stock": 15, "description": "A crisp white men's kameez shalwar with a tonal embroidered collar and placket. A clean classic for Eid and nikah.", "details": ["Wash-and-wear cotton", "Embroidered collar and placket", "Straight shalwar", "Machine wash cold"]},
  {"id": "asal-108", "slug": "gold-jacquard-panjabi", "name": "Gold Jacquard Panjabi", "category": "asia", "origin": "Bangladesh", "price": 9900, "images": ["/products/asia/gold-jacquard-panjabi-1.jpg"], "colors": [{"name": "Antique Gold", "hex": "#B9A16E"}], "sizes": ["S", "M", "L", "XL", "XXL"], "stock": 14, "isNew": true, "description": "A festive panjabi in antique gold jacquard with a band collar, paired here with white churidar. Made to stand out at weddings.", "details": ["Jacquard weave", "Band collar", "Regular fit", "Dry clean recommended"]},
  {"id": "asal-109", "slug": "magenta-silk-saree", "name": "Magenta Silk Saree", "category": "asia", "origin": "Bangladesh", "price": 18900, "images": ["/products/asia/magenta-silk-saree-1.jpg"], "colors": [{"name": "Magenta", "hex": "#C2185B"}], "sizes": ["One size"], "stock": 8, "description": "A vivid magenta silk saree with a fine pinstripe body and a wide woven gold floral border. Comes with a blouse piece.", "details": ["Silk blend", "6 yards with blouse piece", "Woven zari border", "Dry clean only"]},
  {"id": "asal-110", "slug": "marigold-silk-saree", "name": "Marigold Silk Saree", "category": "asia", "origin": "Bangladesh", "price": 16900, "images": ["/products/asia/marigold-silk-saree-1.jpg"], "colors": [{"name": "Marigold", "hex": "#F2A900"}], "sizes": ["One size"], "stock": 8, "description": "A sunny marigold saree with a rich woven border and pallu. Perfect for Gaye Holud and spring celebrations.", "details": ["Silk blend", "6 yards with blouse piece", "Woven border and pallu", "Dry clean only"]},
  {"id": "asal-111", "slug": "chocolate-crepe-abaya", "name": "Chocolate Crepe Abaya", "category": "asia", "origin": "Arabia", "price": 13900, "images": ["/products/asia/chocolate-crepe-abaya-1.jpg"], "colors": [{"name": "Chocolate", "hex": "#5B3A29"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 14, "isNew": true, "description": "A minimal button-front abaya in deep chocolate crepe with wide sleeves and a matching hijab. Quietly elegant, every day.", "details": ["Soft crepe", "Button front", "Matching hijab included", "Hand wash cold"]},
  {"id": "asal-112", "slug": "white-sequin-anarkali", "name": "White Sequin Anarkali Gown", "category": "asia", "origin": "India", "price": 21900, "compareAt": 24900, "images": ["/products/asia/white-sequin-anarkali-1.jpg"], "colors": [{"name": "White", "hex": "#F4F1EA"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 6, "description": "A flared white georgette anarkali with delicate sequin embroidery and a matching bordered dupatta.", "details": ["Georgette with lining", "Sequin embroidery", "Includes dupatta", "Dry clean only"]},
  {"id": "asal-113", "slug": "blush-embroidered-anarkali", "name": "Blush Embroidered Anarkali", "category": "asia", "origin": "Pakistan", "price": 25900, "images": ["/products/asia/blush-embroidered-anarkali-1.jpg"], "colors": [{"name": "Blush", "hex": "#E9D3CB"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 5, "isNew": true, "description": "A soft blush and ivory anarkali with pastel thread embroidery and a net dupatta trimmed with fabric roses.", "details": ["Net and organza", "Thread embroidery", "Rose-trimmed dupatta", "Dry clean only"]},
  {"id": "asal-114", "slug": "maroon-printed-shawl-suit", "name": "Maroon Printed Shawl Suit", "category": "asia", "origin": "Pakistan", "price": 14900, "images": ["/products/asia/maroon-printed-shawl-suit-1.jpg"], "colors": [{"name": "Maroon", "hex": "#6B2230"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 10, "description": "A winter suit in a rich maroon carpet-inspired print, with wide sleeves, ivory trousers and a soft wool-blend shawl.", "details": ["Khaddar printed kurta", "Wide-leg trousers", "Wool-blend shawl", "Dry clean recommended"]},
  {"id": "asal-115", "slug": "teal-organza-suit", "name": "Teal Organza Suit (Unstitched)", "category": "asia", "origin": "Pakistan", "price": 12900, "images": ["/products/asia/teal-organza-suit-1.jpg"], "colors": [{"name": "Teal", "hex": "#1F5E73"}], "sizes": ["One size"], "stock": 9, "description": "An unstitched teal organza suit with a hand-embroidered neckline and a gota-work dupatta. Tailor it exactly the way you like.", "details": ["Organza shirt fabric", "Hand-embroidered neckline", "Gota-work dupatta", "Dry clean only"]},
  {"id": "asal-116", "slug": "ivory-lace-htamein-dress", "name": "Ivory Lace Htamein Dress", "category": "asia", "origin": "Myanmar", "price": 27900, "images": ["/products/asia/ivory-lace-htamein-dress-1.jpg", "/products/asia/ivory-lace-htamein-dress-2.jpg"], "colors": [{"name": "Ivory", "hex": "#F1EADB"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 5, "description": "An all-lace ivory htamein with a mandarin-collar blouse and scalloped edges that fall into a soft train.", "details": ["French-style lace over satin", "Mandarin-collar blouse", "Scalloped train", "Dry clean only"]},
  {"id": "asal-117", "slug": "navy-htamein-ivory-lace", "name": "Navy Htamein with Ivory Lace Blouse", "category": "asia", "origin": "Myanmar", "price": 19900, "images": ["/products/asia/navy-htamein-ivory-lace-1.jpg"], "colors": [{"name": "Navy & Ivory", "hex": "#2A3F8F"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 7, "description": "A royal navy satin htamein embroidered with blue flowers and silver scrolls, paired with a beaded ivory lace blouse.", "details": ["Satin htamein", "Beaded lace blouse", "Embroidered border", "Dry clean only"]},
  {"id": "asal-118", "slug": "emerald-htamein-gold-lace", "name": "Emerald Htamein with Gold Lace Blouse", "category": "asia", "origin": "Myanmar", "price": 18900, "images": ["/products/asia/emerald-htamein-gold-lace-1.jpg"], "colors": [{"name": "Emerald & Gold", "hex": "#1E5B3A"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 7, "description": "A deep emerald htamein with trailing gold flowers, worn with a champagne lace blouse and sheer bishop sleeves.", "details": ["Satin htamein", "Lace blouse with sheer sleeves", "Floral embroidery", "Dry clean only"]},
  {"id": "asal-119", "slug": "plum-htamein-pink-lace", "name": "Plum Htamein with Pink Lace Blouse", "category": "asia", "origin": "Myanmar", "price": 17900, "images": ["/products/asia/plum-htamein-pink-lace-1.jpg"], "colors": [{"name": "Plum & Pink", "hex": "#5A2349"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 8, "description": "A plum silk htamein with pink floral embroidery, paired with a short-sleeved pink lace blouse and pearl buttons.", "details": ["Silk-blend htamein", "Lace blouse, pearl buttons", "Floral embroidery", "Dry clean only"]},
  {"id": "asal-120", "slug": "navy-htamein-sage-lace", "name": "Navy Htamein with Sage Lace Blouse", "category": "asia", "origin": "Myanmar", "price": 17900, "images": ["/products/asia/navy-htamein-sage-lace-1.jpg"], "colors": [{"name": "Navy & Sage", "hex": "#22304A"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 8, "description": "A navy htamein embroidered with small white flowers, worn with a sage lace blouse with knotted Burmese buttons.", "details": ["Cotton-silk htamein", "Lace blouse with knot buttons", "Floral embroidery", "Dry clean only"]},
  {"id": "asal-121", "slug": "ruby-htamein-ivory-lace", "name": "Ruby Htamein with Ivory Lace Blouse", "category": "asia", "origin": "Myanmar", "price": 18900, "images": ["/products/asia/ruby-htamein-ivory-lace-1.jpg"], "colors": [{"name": "Ruby & Ivory", "hex": "#8E1E2A"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 7, "description": "A ruby satin htamein with gold and blush floral embroidery, paired with a long-sleeved ivory lace blouse.", "details": ["Satin htamein", "Lace blouse", "Gold floral embroidery", "Dry clean only"]},
  {"id": "asal-122", "slug": "emerald-acheik-htamein", "name": "Emerald Acheik Htamein Set", "category": "asia", "origin": "Myanmar", "price": 16900, "images": ["/products/asia/emerald-acheik-htamein-1.jpg"], "colors": [{"name": "Emerald", "hex": "#1F6B3A"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 9, "description": "A classic emerald htamein woven with the wave-like acheik pattern in gold and ruby, paired with a crisp white Burmese blouse.", "details": ["Woven acheik silk-blend", "White cotton blouse", "Knotted buttons", "Dry clean only"]},
  {"id": "asal-123", "slug": "sky-blue-taikpon-set", "name": "Sky Blue Silk Taikpon Set", "category": "asia", "origin": "Myanmar", "price": 27900, "images": ["/products/asia/sky-blue-taikpon-set-1.jpg"], "colors": [{"name": "Sky Blue", "hex": "#9CC3DE"}], "sizes": ["S", "M", "L", "XL", "XXL"], "stock": 5, "description": "A men's sky blue silk taikpon jacket with silver embroidered edges, a white mandarin shirt and a matching wave-woven paso.", "details": ["Silk taikpon jacket", "Cotton mandarin shirt", "Woven paso", "Dry clean only"]},
  {"id": "asal-124", "slug": "maroon-silk-taikpon-set", "name": "Maroon Silk Taikpon Set", "category": "asia", "origin": "Myanmar", "price": 22900, "images": ["/products/asia/maroon-silk-taikpon-set-1.jpg"], "colors": [{"name": "Maroon", "hex": "#7A2F3B"}], "sizes": ["S", "M", "L", "XL", "XXL"], "stock": 6, "description": "A lustrous maroon silk taikpon jacket over a white shirt, with a patterned paso in matching tones.", "details": ["Silk taikpon jacket", "Cotton shirt", "Patterned paso", "Dry clean only"]},
  {"id": "asal-125", "slug": "beige-taikpon-jacket", "name": "Beige Taikpon Jacket with Paso", "category": "asia", "origin": "Myanmar", "price": 19900, "images": ["/products/asia/beige-taikpon-jacket-1.jpg"], "colors": [{"name": "Beige & Brown", "hex": "#D8C8B4"}], "sizes": ["S", "M", "L", "XL", "XXL"], "stock": 8, "description": "A soft beige taikpon jacket with knotted buttons and patch pockets, worn over a brown patterned paso.", "details": ["Cotton-silk jacket", "Knotted buttons", "Patterned paso", "Dry clean recommended"]},
  {"id": "asal-126", "slug": "patterned-cotton-paso", "name": "Patterned Cotton Paso", "category": "asia", "origin": "Myanmar", "price": 5900, "images": ["/products/asia/patterned-cotton-paso-1.jpg"], "colors": [{"name": "Charcoal", "hex": "#4A4A4A"}], "sizes": ["One size"], "stock": 25, "bestseller": true, "description": "An everyday men's paso (longyi) in charcoal cotton with a fine geometric weave. Tie it once and wear it all day.", "details": ["Woven cotton", "About 2 m, sewn into a tube", "Traditional tie at the waist", "Machine wash cold"]},
  {"id": "asal-127", "slug": "marigold-printed-tiered-dress", "name": "Marigold Printed Tiered Dress", "category": "asia", "origin": "India", "price": 7900, "images": ["/products/asia/marigold-printed-tiered-dress-1.jpg"], "colors": [{"name": "Marigold", "hex": "#E9961E"}], "sizes": ["XS", "S", "M", "L", "XL"], "stock": 15, "description": "A playful marigold dress with a block-print bodice, smocked cuffs and a multi-stripe tiered skirt.", "details": ["Printed viscose", "Button front", "Tiered skirt", "Machine wash cold"]},
  {
    id: "asal-199",
    slug: "classic-white-thobe",
    name: "Classic White Thobe",
    category: "asia",
    origin: "Arabia",
    price: 9900,
    images: [u("photo-1616147147027-60d49d3582c4")],
    colors: [{ name: "White", hex: "#F7F5F0" }, { name: "Stone", hex: "#BDB6AA" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 25,
    description: "A crisp, full-length thobe with a classic collar and concealed placket, cut from a cool, easy-care cotton blend.",
    details: ["Cotton-poly blend", "Concealed button placket", "Side pockets", "Machine wash cold"],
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
