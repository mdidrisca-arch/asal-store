import { NextResponse } from "next/server";

// Newsletter sign-ups. Right now they are logged on the server.
// To build a real list, connect an email tool here (Mailchimp, Klaviyo,
// Brevo or Resend all have a simple "add contact" API).
export async function POST(req: Request) {
  const { email } = await req.json().catch(() => ({ email: "" }));
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  console.log("Newsletter sign-up:", email);
  return NextResponse.json({ ok: true });
}
