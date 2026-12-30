// Store-wide settings. Change these to match your business.
export const site = {
  name: "ASAL",
  tagline: "Wear what's real.",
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
  // Accounts with these emails can open /admin to manage orders.
  // Set ADMIN_EMAILS in Netlify (comma-separated) so your email stays out of the public code.
  adminEmails: (process.env.ADMIN_EMAILS || "").split(",").map((e) => e.trim()).filter(Boolean),
  // Preview mode: with no Stripe key, checkout creates a test order without taking payment.
  previewMode: !process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes("xxx"),
};

export function money(cents: number) {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(cents / 100);
}
