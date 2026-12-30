import { NextResponse } from "next/server";
import { createUser, startSession, toPublic, validEmail, normEmail } from "@/lib/auth";

export async function POST(req: Request) {
  const { name, email, password } = await req.json().catch(() => ({}));
  if (!name || !String(name).trim()) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!validEmail(normEmail(email))) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  if (typeof password !== "string" || password.length < 8) {
    return NextResponse.json({ error: "Your password needs at least 8 characters." }, { status: 400 });
  }
  const user = await createUser(String(name), email, password);
  if (!user) return NextResponse.json({ error: "An account with this email already exists. Try signing in." }, { status: 409 });
  await startSession(user);
  return NextResponse.json({ user: toPublic(user) });
}
