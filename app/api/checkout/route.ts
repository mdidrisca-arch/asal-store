import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getProductById } from "@/lib/products";
import { site } from "@/lib/site";

type Item = { id: string; color: string; size: string; qty: number };

// Creates a Stripe Checkout session. Prices always come from lib/products.ts
// on the server, so nobody can change a price in their browser.
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || key.includes("xxx")) {
    return NextResponse.json(
      { error: "Payments aren't switched on yet. Add your Stripe secret key to the environment settings." },
      { status: 503 }
    );
  }
  const stripe = new Stripe(key);

  let items: Item[] = [];
  try {
    items = (await req.json()).items ?? [];
  } catch {
    return NextResponse.json({ error: "Invalid cart." }, { status: 400 });
  }
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const taxRate = process.env.STRIPE_TAX_RATE_ID || undefined;
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  let subtotal = 0;

  for (const it of items) {
    const p = getProductById(String(it.id));
    const qty = Math.floor(Number(it.qty));
    if (!p || !Number.isFinite(qty) || qty < 1 || qty > 10) {
      return NextResponse.json({ error: "Something in your cart is no longer available." }, { status: 400 });
    }
    if (!p.colors.some((c) => c.name === it.color) || !p.sizes.includes(it.size)) {
      return NextResponse.json({ error: `Please re-select the colour and size for ${p.name}.` }, { status: 400 });
    }
    if (p.stock < qty) {
      return NextResponse.json({ error: `Sorry, ${p.name} only has ${p.stock} left.` }, { status: 409 });
    }
    subtotal += p.price * qty;
    lineItems.push({
      quantity: qty,
      tax_rates: taxRate ? [taxRate] : undefined,
      price_data: {
        currency: site.currency,
        unit_amount: p.price,
        tax_behavior: "exclusive",
        product_data: {
          name: p.name,
          description: `${it.color} / ${it.size}`,
          images: [p.images[0]],
          metadata: { productId: p.id, color: it.color, size: it.size },
        },
      },
    });
  }

  const free = subtotal >= site.freeShippingOver;
  const origin = req.headers.get("origin") || site.url;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      // Cards (Visa, Mastercard, Amex, Discover), Apple Pay, Google Pay and Link
      // are shown automatically based on what you turn on in Stripe > Settings > Payment methods.
      allow_promotion_codes: true,
      billing_address_collection: "required",
      shipping_address_collection: { allowed_countries: ["CA", "US"] },
      phone_number_collection: { enabled: true },
      automatic_tax: { enabled: process.env.STRIPE_AUTOMATIC_TAX === "true" },
      shipping_options: [
        {
          shipping_rate_data: {
            display_name: free ? "Free standard shipping" : "Standard shipping",
            type: "fixed_amount",
            fixed_amount: { amount: free ? 0 : site.standardShipping, currency: site.currency },
            tax_behavior: "exclusive",
            delivery_estimate: { minimum: { unit: "business_day", value: 3 }, maximum: { unit: "business_day", value: 7 } },
          },
        },
        {
          shipping_rate_data: {
            display_name: "Express shipping",
            type: "fixed_amount",
            fixed_amount: { amount: site.expressShipping, currency: site.currency },
            tax_behavior: "exclusive",
            delivery_estimate: { minimum: { unit: "business_day", value: 1 }, maximum: { unit: "business_day", value: 3 } },
          },
        },
      ],
      metadata: {
        cart: JSON.stringify(items.map((i) => [i.id, i.color, i.size, i.qty])).slice(0, 500),
      },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("Stripe checkout error", e);
    return NextResponse.json({ error: "We couldn't start checkout. Please try again." }, { status: 500 });
  }
}
