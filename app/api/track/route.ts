import { NextResponse } from "next/server";
import { getOrder, publicOrder } from "@/lib/orders";
import { currentUser, isAdminEmail, normEmail } from "@/lib/auth";

// Anyone can track an order with its number AND the email used to place it.
export async function POST(req: Request) {
  const { number, email } = await req.json().catch(() => ({}));
  const order = number ? await getOrder(number) : null;
  // Signed-in customers can open their own orders without typing their email
  const user = await currentUser();
  const who = email ? normEmail(email) : user?.email;
  const allowed = !!order && order.status !== "pending" && (normEmail(order.email) === who || (!!user && isAdminEmail(user.email)));
  if (!order || !allowed) {
    return NextResponse.json({ error: "We couldn't find an order with that number and email. Check both and try again." }, { status: 404 });
  }
  return NextResponse.json({ order: publicOrder(order) });
}
