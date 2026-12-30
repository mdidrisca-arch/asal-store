import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
const t = <T,>(p: Promise<T>, ms = 6000) => Promise.race([p, new Promise<never>((_, r) => setTimeout(() => r(new Error("timeout " + ms)), ms))]);
export async function GET() {
  const out: Record<string, unknown> = {
    env: { NETLIFY: !!process.env.NETLIFY, CTX: !!process.env.NETLIFY_BLOBS_CONTEXT, SITE_ID: !!process.env.SITE_ID, gctx: !!(globalThis as any).netlifyBlobsContext },
  };
  const { getStore } = await import("@netlify/blobs");
  for (const c of ["eventual", "strong"] as const) {
    const s0 = Date.now();
    try {
      const s = getStore({ name: "diag", consistency: c });
      await t(s.setJSON("k", { at: s0 }));
      const v = await t(s.get("k", { type: "json" }));
      out[c] = { ok: true, v, ms: Date.now() - s0 };
    } catch (e) {
      out[c] = { ok: false, err: String(e), ms: Date.now() - s0 };
    }
  }
  return NextResponse.json(out);
}
