import { NextResponse } from "next/server";

// Contact form messages. They are logged on the server for now.
// To get them by email, add an email service here (for example Resend).
export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  const { name, email, message } = data ?? {};
  if (!name || !email || !message || String(message).length > 5000) {
    return NextResponse.json({ error: "Please fill in every field." }, { status: 400 });
  }
  console.log("Contact message:", { name, email, order: data.order, message });
  return NextResponse.json({ ok: true });
}
