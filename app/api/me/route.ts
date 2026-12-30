import { NextResponse } from "next/server";
import { currentUser, toPublic } from "@/lib/auth";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET() {
  const u = await currentUser();
  return NextResponse.json({ user: u ? toPublic(u) : null, previewMode: site.previewMode });
}
