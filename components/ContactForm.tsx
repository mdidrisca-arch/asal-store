"use client";

import { useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("busy");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    setState(res?.ok ? "done" : "error");
  }
  if (state === "done") return <p className="text-lg">Thanks! Your message has been sent. We&apos;ll be in touch soon.</p>;
  return (
    <form onSubmit={submit} className="grid sm:grid-cols-2 gap-5 not-prose mt-4">
      <label className="flex flex-col gap-2">Name<input name="name" required className="field" autoComplete="name" /></label>
      <label className="flex flex-col gap-2">Email<input name="email" type="email" required className="field" autoComplete="email" /></label>
      <label className="flex flex-col gap-2 sm:col-span-2">Order number (optional)<input name="order" className="field" /></label>
      <label className="flex flex-col gap-2 sm:col-span-2">Message<textarea name="message" required rows={6} className="field" /></label>
      <div className="sm:col-span-2">
        <button disabled={state === "busy"} className="btn btn-dark">{state === "busy" ? "Sending…" : "Send message"}</button>
        {state === "error" && <p role="alert" className="text-sale mt-3">Couldn&apos;t send your message. Please try again or email us.</p>}
      </div>
    </form>
  );
}
