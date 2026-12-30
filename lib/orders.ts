// Orders: every order gets a number like ASAL-7K3F9Q the moment checkout starts.
import { randomInt } from "crypto";
import { store } from "./db";
import { normEmail } from "./auth";
import { sendNewOrderAlert, sendStatusEmail } from "./email";

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export const statusInfo: Record<OrderStatus, { label: string; note: string }> = {
  pending: { label: "Awaiting payment", note: "We'll start on your order as soon as payment goes through." },
  processing: { label: "Order confirmed", note: "Payment received. We're preparing your order." },
  shipped: { label: "Shipped", note: "Your order is on its way." },
  delivered: { label: "Delivered", note: "Your order has been delivered. Enjoy!" },
  cancelled: { label: "Cancelled", note: "This order was cancelled." },
};
export const statusSteps: OrderStatus[] = ["processing", "shipped", "delivered"];

export type OrderItem = { id: string; slug: string; name: string; color: string; size: string; qty: number; price: number; image: string };
export type Order = {
  number: string;
  email: string;
  name?: string;
  userId?: string;
  items: OrderItem[];
  subtotal: number;
  shipping?: number;
  tax?: number;
  discount?: number;
  total?: number;
  status: OrderStatus;
  test?: boolean; // placed in preview mode, no payment taken
  stripeSessionId?: string;
  address?: string;
  carrier?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  history: { status: OrderStatus; at: string; note?: string }[];
  emailed?: string[]; // which status emails the customer has been sent
  createdAt: string;
};

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O, 1/I/L

export function newOrderNumber() {
  let s = "";
  for (let i = 0; i < 6; i++) s += ALPHABET[randomInt(ALPHABET.length)];
  return `ASAL-${s}`;
}
export const normNumber = (n: string) => String(n || "").trim().toUpperCase().replace(/\s+/g, "");

export async function saveOrder(o: Order) {
  const s = await store("orders");
  await s.set(`order/${o.number}`, o);
  await s.set(`email/${normEmail(o.email)}/${o.number}`, { number: o.number, createdAt: o.createdAt });
}

export async function getOrder(number: string) {
  return (await store("orders")).get<Order>(`order/${normNumber(number)}`);
}

export async function ordersForEmail(email: string) {
  const s = await store("orders");
  const keys = await s.list(`email/${normEmail(email)}/`);
  const orders = await Promise.all(keys.map((k) => s.get<Order>(`order/${k.split("/").pop()}`)));
  return orders.filter((o): o is Order => !!o && o.status !== "pending").sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function allOrders() {
  const s = await store("orders");
  const keys = await s.list("order/");
  const orders = await Promise.all(keys.map((k) => s.get<Order>(k)));
  return orders.filter((o): o is Order => !!o).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function setStatus(o: Order, status: OrderStatus, note?: string) {
  const changed = o.status !== status;
  if (changed) o.history.push({ status, at: new Date().toISOString(), note });
  o.status = status;
  await saveOrder(o);
  // Email the customer (and the shop for new orders). Never blocks the order if email fails.
  if (changed && status !== "pending") {
    await sendStatusEmail(o, status);
    if (status === "processing" && o.history.length <= 2) await sendNewOrderAlert(o);
    await saveOrder(o);
  }
  return o;
}

export function trackingLink(carrier?: string, num?: string) {
  if (!num) return undefined;
  const n = encodeURIComponent(num.replace(/\s+/g, ""));
  switch ((carrier || "").toLowerCase()) {
    case "canada post": return `https://www.canadapost-postescanada.ca/track-reperage/en#/search?searchFor=${n}`;
    case "ups": return `https://www.ups.com/track?tracknum=${n}`;
    case "fedex": return `https://www.fedex.com/fedextrack/?trknbr=${n}`;
    case "purolator": return `https://www.purolator.com/en/shipping/tracker?pin=${n}`;
    case "dhl": return `https://www.dhl.com/ca-en/home/tracking.html?tracking-id=${n}`;
    default: return undefined;
  }
}

// Only what a customer should see when tracking
export function publicOrder(o: Order) {
  return {
    number: o.number,
    status: o.status,
    label: statusInfo[o.status].label,
    note: o.test && o.status === "processing" ? "Test order received (no payment taken). We're preparing it." : statusInfo[o.status].note,
    test: !!o.test,
    items: o.items,
    subtotal: o.subtotal,
    shipping: o.shipping,
    tax: o.tax,
    discount: o.discount,
    total: o.total,
    carrier: o.carrier,
    trackingNumber: o.trackingNumber,
    trackingUrl: o.trackingUrl || trackingLink(o.carrier, o.trackingNumber),
    history: o.history,
    createdAt: o.createdAt,
  };
}
export type PublicOrder = ReturnType<typeof publicOrder>;
