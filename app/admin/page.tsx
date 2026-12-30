import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, isAdminEmail } from "@/lib/auth";
import AdminOrders from "@/components/AdminOrders";

export const metadata = { title: "Manage orders", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Admin() {
  const user = await currentUser();
  if (!user) redirect("/account/login?next=/admin");
  if (!isAdminEmail(user.email)) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="text-3xl font-medium mb-3">Staff only</h1>
        <p className="text-muted mb-6">This page is for the ASAL team.</p>
        <Link href="/account" className="btn btn-dark">Go to my account</Link>
      </div>
    );
  }
  return <AdminOrders />;
}
