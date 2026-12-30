import { NextResponse } from "next/server";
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
  await step(out, "meta", () => s.getMetadata("order/ASAL-ZZZZZZ"));
  await step(out, "withMeta", () => s.getWithMetadata("order/ASAL-ZZZZZZ", { type: "json" }));
  await step(out, "textGet", () => s.get("order/ASAL-ZZZZZZ"));
  const e = getStore({ name: "orders" });
  await step(out, "eventualGet", () => e.get("order/ASAL-ZZZZZZ", { type: "json" }));
  await step(out, "listExact", () => s.list({ prefix: "order/ASAL-ZZZZZZ" }).then((r) => r.blobs.length));
  await step(out, "currentUser", () => currentUser());
  return NextResponse.json(out);
}
