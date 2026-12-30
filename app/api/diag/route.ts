import { NextResponse } from "next/server";
import { getOrder } from "@/lib/orders";
import { currentUser } from "@/lib/auth";
export const dynamic = "force-dynamic";
const t = <T,>(p: Promise<T>, ms = 6000) => Promise.race([p, new Promise<never>((_, r) => setTimeout(() => r(new Error("timeout " + ms)), ms))]);
async function step(out: Record<string, unknown>, name: string, f: () => Promise<unknown>) {
  const s0 = Date.now();
  try { out[name] = { ok: true, v: await t(f()), ms: Date.now() - s0 }; } catch (e) { out[name] = { ok: false, err: String(e), ms: Date.now() - s0 }; }
}
export async function GET() {
  const out: Record<string, unknown> = {};
  const { getStore } = await import("@netlify/blobs");
  const s = getStore({ name: "orders", consistency: "strong" });
  await step(out, "missingGet", () => s.get("order/ASAL-ZZZZZZ", { type: "json" }));
  await step(out, "list", () => s.list({ prefix: "email/" }).then((r) => r.blobs.length));
  await step(out, "getOrder", () => getOrder("ASAL-ZZZZZZ"));
  await step(out, "currentUser", () => currentUser());
  return NextResponse.json(out);
}
