import { NextResponse } from "next/server";
import Stripe from "stripe";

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
      const s = event.data.object as Stripe.Checkout.Session;
      // A new paid order. Stripe has already emailed the customer a receipt
      // (turn on "Successful payments" emails in Stripe > Settings > Emails).
      // This is the place to send the order to a fulfilment service, update
      // stock in a database, or notify you on Slack/email.
      console.log("New order", {
        id: s.id,
        amount: s.amount_total,
        email: s.customer_details?.email,
        name: s.customer_details?.name,
        shipping: s.collected_information?.shipping_details?.address,
        cart: s.metadata?.cart,
      });
      break;
    }
    case "charge.refunded":
      console.log("Refund issued", (event.data.object as Stripe.Charge).id);
      break;
  }
  return NextResponse.json({ received: true });
}
