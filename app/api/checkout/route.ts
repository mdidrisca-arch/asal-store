import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getProductById } from "@/lib/products";
import { site } from "@/lib/site";
import { currentUser, normEmail, validEmail } from "@/lib/auth";
import { newOrderNumber, saveOrder, setStatus, type Order, type OrderItem } from "@/lib/orders";

type Item = { id: string; color: string; size: string; qty: number };

// Starts checkout. Every order gets its number here, before payment.
// Prices always come from lib/products.ts on the server.
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const items: Item[] = Array.isArray(body.items) ? body.items : [];
  if (items.length === 0 || items.length > 50) return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });

  const orderItems: OrderItem[] = [];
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
    if (p.stock < qty) return NextResponse.json({ error: `Sorry, ${p.name} only has ${p.stock} left.` }, { status: 409 });
    subtotal += p.price * qty;
    orderItems.push({ id: p.id, slug: p.slug, name: p.name, color: it.color, size: it.size, qty, price: p.price, image: p.images[0] });
  }

  const user = await currentUser();
  const email = normEmail(user?.email || body.email || "");
  const free = subtotal >= site.freeShippingOver;
  const number = newOrderNumber();
  const order: Order = {
    number,
    email,
    name: user?.name,
    userId: user?.id,
    items: orderItems,
    subtotal,
    status: "pending",
    history: [{ status: "pending", at: new Date().toISOString() }],
    createdAt: new Date().toISOString(),
  };
  const origin = req.headers.get("origin") || site.url;

  // ── Preview mode: no Stripe key yet, so place a test order with no payment ──
  if (site.previewMode) {
    if (!validEmail(email)) return NextResponse.json({ needEmail: true, error: "Enter your email to place a test order." }, { status: 400 });
    order.test = true;
    order.shipping = free ? 0 : site.standardShipping;
    order.tax = 0;
    order.total = subtotal + order.shipping;
    await saveOrder(order);
    await setStatus(order, "processing", "Test order placed in preview mode. No payment taken.");
    return NextResponse.json({ url: `${origin}/success?order=${number}` });
  }

  // ── Real checkout with Stripe ──
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  const taxRate = process.env.STRIPE_TAX_RATE_ID || undefined;
  await saveOrder(order);
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      client_reference_id: number,
      customer_email: validEmail(email) ? email : undefined,
      line_items: orderItems.map((it) => ({
        quantity: it.qty,
        tax_rates: taxRate ? [taxRate] : undefined,
        price_data: {
          currency: site.currency,
          unit_amount: it.price,
          tax_behavior: "exclusive",
          product_data: { name: it.name, description: `${it.color} / ${it.size}`, images: it.image.startsWith("http") ? [it.image] : [`${origin}${it.image}`] },
        },
      })),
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
      // The order number appears on the Stripe receipt email
      payment_intent_data: { description: `ASAL order ${number}`, metadata: { orderNumber: number } },
      metadata: { orderNumber: number },
      success_url: `${origin}/success?order=${number}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });
    order.stripeSessionId = session.id;
    await saveOrder(order);
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("Stripe checkout error", e);
    return NextResponse.json({ error: "We couldn't start checkout. Please try again." }, { status: 500 });
  }
}
