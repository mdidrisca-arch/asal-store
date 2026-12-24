// Store-wide settings. Change these to match your business.
export const site = {
  name: "ASAL",
  tagline: "Made to last. Made to be yours.",
  description:
    "ASAL makes considered clothing in natural tones: everyday essentials, soft tailoring and outerwear, shipped across Canada.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "hello@asal.ca", // change to your real email
  location: "London, Ontario, Canada",
  currency: "cad",
  freeShippingOver: 10000, // cents: free standard shipping over $100
  standardShipping: 1000, // $10
  expressShipping: 2000, // $20
  returnDays: 30,
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  tiktok: "https://tiktok.com/",
};

export function money(cents: number) {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(cents / 100);
}
