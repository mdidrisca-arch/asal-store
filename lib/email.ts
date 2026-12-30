// Order emails, sent with Resend (https://resend.com, free for 3,000 emails a month).
// Turned on by setting RESEND_API_KEY in Netlify. With no key, nothing is sent and orders work as normal.
// EMAIL_FROM sets the sender, e.g. "ASAL <orders@yourdomain.com>" once your domain is verified in Resend.
import type { Order } from "./orders";
import { site, money } from "./site";

type Kind = "processing" | "shipped" | "delivered" | "cancelled";

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const emailEnabled = () => !!process.env.RESEND_API_KEY;

async function send(to: string | string[], subject: string, html: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "ASAL <onboarding@resend.dev>",
        to,
        subject,
        html,
        text,
        ...(process.env.EMAIL_REPLY_TO ? { reply_to: process.env.EMAIL_REPLY_TO } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("Email not sent:", res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (e) {
    console.error("Email not sent:", e);
    return false;
  }
}

function layout(title: string, intro: string, order: Order, extraHtml = "") {
  const trackUrl = `${site.url}/track?order=${encodeURIComponent(order.number)}`;
  const rows = order.items
    .map(
      (i) => `<tr><td style="padding:8px 0;border-bottom:1px solid #eee5da">${esc(i.name)}<br><span style="color:#7a6e63;font-size:13px">${esc(i.color)} · ${esc(i.size)} · Qty ${i.qty}</span></td><td style="padding:8px 0;border-bottom:1px solid #eee5da;text-align:right">${money(i.price * i.qty)}</td></tr>`,
    )
    .join("");
  const total = order.total ?? order.subtotal + (order.shipping ?? 0) + (order.tax ?? 0) - (order.discount ?? 0);
  return `<!doctype html><html><body style="margin:0;background:#f7f4ef;font-family:Helvetica,Arial,sans-serif;color:#2b2420">
<div style="max-width:560px;margin:0 auto;padding:32px 20px">
  <p style="font-size:26px;font-weight:700;letter-spacing:4px;margin:0 0 4px">ASAL</p>
  <p style="font-size:12px;letter-spacing:2px;color:#8a7b6b;margin:0 0 28px">WEAR WHAT'S REAL.</p>
  <div style="background:#fff;border-radius:14px;padding:28px">
    <h1 style="font-size:22px;margin:0 0 10px">${esc(title)}</h1>
    <p style="margin:0 0 18px;line-height:1.5">${intro}</p>
    <p style="margin:0 0 18px;background:#2b2420;color:#f7f4ef;border-radius:10px;padding:14px 16px">Order number<br><strong style="font-size:20px;letter-spacing:1px">${esc(order.number)}</strong></p>
    ${extraHtml}
    <table style="width:100%;border-collapse:collapse;font-size:14px">${rows}
      <tr><td style="padding:10px 0;font-weight:700">Total</td><td style="padding:10px 0;text-align:right;font-weight:700">${money(total)}</td></tr>
    </table>
    <p style="margin:24px 0 0"><a href="${trackUrl}" style="display:inline-block;background:#2b2420;color:#f7f4ef;text-decoration:none;padding:12px 22px;border-radius:999px">Track your order</a></p>
  </div>
  <p style="font-size:12px;color:#8a7b6b;margin:20px 0 0;line-height:1.5">Questions? Reply to this email or write to ${esc(site.email)}.<br>ASAL · ${esc(site.location)}</p>
</div></body></html>`;
}

// Sends the customer an email for this status. Each status is emailed once per order.
export async function sendStatusEmail(order: Order, kind: Kind) {
  if (!emailEnabled() || !order.email) return;
  order.emailed ??= [];
  if (order.emailed.includes(kind)) return;

  const first = (order.name || "").split(" ")[0];
  const hi = first ? `Hi ${esc(first)}, ` : "";
  const testNote = order.test ? " This was a test order, so no payment was taken." : "";
  let subject = "", title = "", intro = "", extra = "";
  if (kind === "processing") {
    subject = `Your ASAL order ${order.number} is confirmed`;
    title = "Thank you for your order";
    intro = `${hi}we've received your order and we're getting it ready.${testNote} Keep your order number to track it any time.`;
    if (order.address) extra = `<p style="margin:0 0 18px;font-size:14px;color:#5c5047">Shipping to: ${esc(order.address)}</p>`;
  } else if (kind === "shipped") {
    subject = `Your ASAL order ${order.number} has shipped`;
    title = "Your order is on its way";
    intro = `${hi}good news: your order has left us.`;
    if (order.trackingNumber)
      extra = `<p style="margin:0 0 18px;font-size:14px">${esc(order.carrier || "Courier")} tracking number: <strong>${esc(order.trackingNumber)}</strong>${
        order.trackingUrl ? `<br><a href="${esc(order.trackingUrl)}" style="color:#2b2420">Follow it with ${esc(order.carrier)}</a>` : ""
      }</p>`;
  } else if (kind === "delivered") {
    subject = `Your ASAL order ${order.number} was delivered`;
    title = "Your order has arrived";
    intro = `${hi}your order has been delivered. We hope you love it. If anything isn't right, you have ${site.returnDays} days to return it.`;
  } else {
    subject = `Your ASAL order ${order.number} was cancelled`;
    title = "Your order was cancelled";
    intro = `${hi}your order has been cancelled. If you were charged, the refund goes back to your original payment method. Reply to this email if you have any questions.`;
  }
  const text = `${title}\n\nOrder number: ${order.number}\n\nTrack it: ${site.url}/track?order=${order.number}\n\nASAL · ${site.location}`;
  if (await send(order.email, subject, layout(title, intro, order, extra), text)) order.emailed.push(kind);
}

// Lets the shop owner know a new order came in.
export async function sendNewOrderAlert(order: Order) {
  if (!emailEnabled() || site.adminEmails.length === 0) return;
  const total = order.total ?? order.subtotal;
  const lines = order.items.map((i) => `${i.qty} × ${i.name} (${i.color}, ${i.size})`).join("\n");
  const html = `<p>New ${order.test ? "<strong>test</strong> " : ""}order <strong>${esc(order.number)}</strong> from ${esc(order.name || order.email)} (${esc(order.email)}), ${money(total)}.</p><pre style="font-family:inherit">${esc(lines)}</pre><p><a href="${site.url}/admin">Open orders</a></p>`;
  await send(site.adminEmails, `New ${order.test ? "test " : ""}order ${order.number} · ${money(total)}`, html, `New order ${order.number}\n${lines}\n${site.url}/admin`);
}
