import Link from "next/link";
import Stripe from "stripe";
import ClearCart from "@/components/ClearCart";
import { money } from "@/lib/site";

export const metadata = { title: "Thank you", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Success({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  let session: Stripe.Checkout.Session | null = null;
  let items: Stripe.LineItem[] = [];
  const key = process.env.STRIPE_SECRET_KEY;
  if (key && session_id) {
    try {
      const stripe = new Stripe(key);
      session = await stripe.checkout.sessions.retrieve(session_id);
      items = (await stripe.checkout.sessions.listLineItems(session_id, { limit: 50 })).data;
    } catch {}
  }
  const paid = session?.payment_status === "paid";

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20">
      {paid && <ClearCart />}
      <p className="eyebrow mb-3">{paid ? "Order confirmed" : "Thank you"}</p>
      <h1 className="text-4xl sm:text-5xl font-medium mb-4">
        {paid ? `Thank you${session?.customer_details?.name ? `, ${session.customer_details.name.split(" ")[0]}` : ""}!` : "We're processing your order"}
      </h1>
      <p className="text-muted text-lg mb-10">
        {paid
          ? `Your order is confirmed. A receipt is on its way to ${session?.customer_details?.email ?? "your email"}. We'll email you again when it ships.`
          : "If your payment went through, you'll get a confirmation email shortly."}
      </p>
      {paid && (
        <div className="rounded-2xl bg-white border border-line p-6 sm:p-8 mb-10">
          <p className="text-sm text-muted mb-4">Order reference: {session!.id.slice(-10).toUpperCase()}</p>
          <ul className="divide-y divide-line">
            {items.map((i) => (
              <li key={i.id} className="py-3 flex justify-between gap-4">
                <span>{i.quantity} × {i.description}</span>
                <span>{money(i.amount_total)}</span>
              </li>
            ))}
          </ul>
          <div className="pt-4 mt-2 border-t border-line flex justify-between text-lg font-medium">
            <span>Total paid</span><span>{money(session!.amount_total ?? 0)}</span>
          </div>
        </div>
      )}
      <Link href="/shop" className="btn btn-dark">Continue shopping</Link>
    </div>
  );
}
