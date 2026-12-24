"use client";

import { useState } from "react";

export default function Newsletter({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    }).catch(() => null);
    setState(res?.ok ? "done" : "error");
  }

  if (state === "done") return <p className={dark ? "text-tan" : "text-tan-dark"}>You&apos;re on the list. Use code <strong>WELCOME10</strong> at checkout for 10% off your first order.</p>;

  return (
    <form onSubmit={submit}>
      <label htmlFor={dark ? "nl-footer" : "nl-main"} className={`block text-sm mb-2 ${dark ? "text-white/80" : "text-muted"}`}>
        Join the list for new drops and 10% off your first order
      </label>
      <div className="flex gap-2">
        <input
          id={dark ? "nl-footer" : "nl-main"}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={`field ${dark ? "bg-white/10 border-white/25 text-white placeholder:text-white/50" : ""}`}
        />
        <button disabled={state === "busy"} className={`btn shrink-0 ${dark ? "btn-light" : "btn-dark"}`}>Subscribe</button>
      </div>
      {state === "error" && <p role="alert" className="text-sm mt-2 text-sale">Couldn&apos;t sign you up. Please try again.</p>}
    </form>
  );
}
