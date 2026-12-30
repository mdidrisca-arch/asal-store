import { NextResponse } from "next/server";
import { currentUser, isAdminEmail } from "@/lib/auth";
import { allOrders, getOrder, saveOrder, setStatus, trackingLink, type OrderStatus } from "@/lib/orders";

async function requireAdmin() {
  const u = await currentUser();
  return u && isAdminEmail(u.email) ? u : null;
}

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const orders = (await allOrders()).filter((o) => o.status !== "pending");
  return NextResponse.json({ orders });
}

const allowed: OrderStatus[] = ["processing", "shipped", "delivered", "cancelled"];

export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const { number, status, carrier, trackingNumber, note } = await req.json().catch(() => ({}));
  const order = number ? await getOrder(number) : null;
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  if (carrier !== undefined) order.carrier = String(carrier).slice(0, 40) || undefined;
  if (trackingNumber !== undefined) order.trackingNumber = String(trackingNumber).trim().slice(0, 60) || undefined;
  order.trackingUrl = trackingLink(order.carrier, order.trackingNumber);
  if (status && allowed.includes(status)) await setStatus(order, status, note ? String(note).slice(0, 200) : undefined);
  else await saveOrder(order);
  return NextResponse.json({ order });
}
