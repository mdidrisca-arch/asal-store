import { NextResponse } from "next/server";
import Stripe from "stripe";
import { finalizeFromSession } from "@/lib/finalize";

// Stripe calls this URL after events like a completed payment.
// Add it in Stripe > Developers > Webhooks:  https://YOUR-SITE/api/webhook
// Events to send: checkout.session.completed, charge.refunded
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!key || !secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });

  const stripe = new Stripe(key);
  const body = await req.text();
  const sig = req.headers.get("stripe-signature") || "";

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, secret);
  } catch {
    return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      // A new paid order: give it its "Order confirmed" status.
      // Stripe has already emailed the customer a receipt with the order number.
      const order = await finalizeFromSession(event.data.object as Stripe.Checkout.Session);
      console.log("Order paid", order?.number);
      break;
    }
    case "charge.refunded":
      console.log("Refund issued", (event.data.object as Stripe.Charge).id);
      break;
  }
  return NextResponse.json({ received: true });
}
