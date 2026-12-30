import Stripe from "stripe";
import { getOrder, saveOrder, setStatus } from "./orders";

// Marks an order as paid using the Stripe Checkout session.
// Called by both the webhook and the thank-you page, so it is safe to run twice.
export async function finalizeFromSession(session: Stripe.Checkout.Session) {
  const number = session.metadata?.orderNumber || session.client_reference_id;
  if (!number || session.payment_status !== "paid") return null;
  const order = await getOrder(number);
  if (!order) return null;
  if (order.status !== "pending") return order;
  const d = session.customer_details;
  const ship = session.collected_information?.shipping_details;
  order.email = d?.email || order.email;
  order.name = ship?.name || d?.name || order.name;
  const a = ship?.address || d?.address;
  if (a) order.address = [a.line1, a.line2, a.city, a.state, a.postal_code, a.country].filter(Boolean).join(", ");
  order.total = session.amount_total ?? undefined;
  order.shipping = session.total_details?.amount_shipping ?? undefined;
  order.tax = session.total_details?.amount_tax ?? undefined;
  order.discount = session.total_details?.amount_discount || undefined;
  order.stripeSessionId = session.id;
  await saveOrder(order);
  return setStatus(order, "processing");
}
