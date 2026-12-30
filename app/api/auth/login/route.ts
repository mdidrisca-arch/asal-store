import { NextResponse } from "next/server";
import { checkPassword, findUserByEmail, startSession, toPublic } from "@/lib/auth";

export async function POST(req: Request) {
  const { email, password } = await req.json().catch(() => ({}));
  const user = email ? await findUserByEmail(email) : null;
  if (!user || typeof password !== "string" || !checkPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: "That email and password don't match." }, { status: 401 });
  }
  await startSession(user);
  return NextResponse.json({ user: toPublic(user) });
}
