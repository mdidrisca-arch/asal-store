import Image from "next/image";
import Link from "next/link";
import Stripe from "stripe";
import ClearCart from "@/components/ClearCart";
import { money } from "@/lib/site";
import { getOrder, statusInfo } from "@/lib/orders";
import { finalizeFromSession } from "@/lib/finalize";

export const metadata = { title: "Thank you", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Success({ searchParams }: { searchParams: Promise<{ order?: string; session_id?: string }> }) {
  const { order: number, session_id } = await searchParams;
  let order = number ? await getOrder(number) : null;

  // Back from Stripe: confirm the payment now, in case the webhook hasn't arrived yet
  const key = process.env.STRIPE_SECRET_KEY;
  if (order && order.status === "pending" && session_id && key && !key.includes("xxx")) {
    try {
      const session = await new Stripe(key).checkout.sessions.retrieve(session_id);
      if ((session.metadata?.orderNumber || session.client_reference_id) === order.number) {
        order = (await finalizeFromSession(session)) ?? order;
      }
    } catch {}
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20">
        <h1 className="text-4xl font-medium mb-4">Thank you</h1>
        <p className="text-muted text-lg mb-8">If your payment went through, you&apos;ll get a confirmation email with your order number shortly.</p>
        <Link href="/track" className="btn btn-dark">Track an order</Link>
      </div>
    );
  }

  const confirmed = order.status !== "pending";
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16 sm:py-20">
      {confirmed && <ClearCart />}
      <p className="eyebrow mb-3">{confirmed ? "Order confirmed" : "Processing payment"}</p>
      <h1 className="text-4xl sm:text-5xl font-medium mb-4">Thank you{order.name ? `, ${order.name.split(" ")[0]}` : ""}!</h1>
      {order.test && (
        <p className="rounded-xl bg-sand px-4 py-3 text-sm mb-6">Preview mode: this is a test order. No payment was taken.</p>
      )}
      <div className="rounded-2xl bg-ink text-white p-6 sm:p-8 mb-8">
        <p className="text-white/70 text-sm mb-1">Your order number</p>
        <p className="text-3xl sm:text-4xl font-medium tracking-wider text-tan">{order.number}</p>
        <p className="text-white/75 mt-3 text-sm">
          {order.test && order.status === "processing" ? "We're preparing your test order." : confirmed ? statusInfo[order.status].note : statusInfo.pending.note} Keep this number to track your order.
          {order.email && !order.test ? <> Your receipt is on its way to <strong className="text-white">{order.email}</strong>.</> : null}
        </p>
      </div>
      <div className="rounded-2xl bg-white border border-line p-6 sm:p-8 mb-8">
        <ul className="divide-y divide-line">
          {order.items.map((i) => (
            <li key={`${i.id}${i.color}${i.size}`} className="py-3 flex gap-4 items-center">
              <div className="relative w-14 h-16 rounded-lg overflow-hidden bg-sand shrink-0">
                <Image src={i.image} alt="" fill sizes="56px" className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium">{i.name}</p>
                <p className="text-sm text-muted">{i.color} · {i.size} · Qty {i.qty}</p>
              </div>
              <span>{money(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        {order.total !== undefined && (
          <div className="pt-4 mt-2 border-t border-line flex justify-between text-lg font-medium">
            <span>Total{order.test ? " (test)" : " paid"}</span><span>{money(order.total)}</span>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href={`/track?order=${order.number}`} className="btn btn-dark">Track this order</Link>
        <Link href="/account" className="btn btn-outline">My account</Link>
        <Link href="/shop" className="btn btn-outline">Continue shopping</Link>
      </div>
    </div>
  );
}
