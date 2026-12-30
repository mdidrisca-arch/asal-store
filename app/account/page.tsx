import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, isAdminEmail } from "@/lib/auth";
import { ordersForEmail, statusInfo } from "@/lib/orders";
import { money } from "@/lib/site";
import LogoutButton from "@/components/LogoutButton";

export const metadata = { title: "My account", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Account() {
  const user = await currentUser();
  if (!user) redirect("/account/login");
  const orders = await ordersForEmail(user.email);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <p className="eyebrow mb-2">My account</p>
          <h1 className="text-4xl sm:text-5xl font-medium">Hi, {user.name.split(" ")[0]}</h1>
          <p className="text-muted mt-2">{user.email}</p>
        </div>
        <div className="flex gap-3">
          {isAdminEmail(user.email) && <Link href="/admin" className="btn btn-dark">Manage orders</Link>}
          <LogoutButton />
        </div>
      </div>

      <h2 className="text-2xl font-medium mb-5">Your orders</h2>
      {orders.length === 0 ? (
        <div className="rounded-2xl bg-white border border-line p-8 text-center">
          <p className="mb-5 text-muted">No orders yet. Orders placed with {user.email} will show up here.</p>
          <Link href="/shop" className="btn btn-dark">Start shopping</Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {orders.map((o) => (
            <li key={o.number} className="rounded-2xl bg-white border border-line p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="font-medium text-lg tracking-wide">{o.number}{o.test && <span className="ml-2 text-xs rounded-full bg-sand px-2 py-0.5 align-middle">Test</span>}</p>
                  <p className="text-sm text-muted">{new Date(o.createdAt).toLocaleDateString("en-CA", { dateStyle: "medium" })} · {o.items.reduce((n, i) => n + i.qty, 0)} items{o.total !== undefined ? ` · ${money(o.total)}` : ""}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-sm font-medium ${o.status === "delivered" ? "bg-[#e3efe6] text-[#25603a]" : o.status === "cancelled" ? "bg-[#f6e3df] text-sale" : "bg-sand"}`}>
                  {statusInfo[o.status].label}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {o.items.slice(0, 4).map((i) => (
                    <div key={`${i.id}${i.color}${i.size}`} className="relative w-12 h-14 rounded-lg overflow-hidden bg-sand border-2 border-white">
                      <Image src={i.image} alt="" fill sizes="48px" className="object-cover" />
                    </div>
                  ))}
                </div>
                <Link href={`/track?order=${o.number}`} className="ml-auto underline underline-offset-4">Track order</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
