"use client";

import { useState } from "react";
import type { Content } from "@/lib/content";

type Status = "idle" | "sending" | "ok" | "error";

// Sends messages through Web3Forms, so your email never appears on the site.
// A hidden "botcheck" field catches most spam bots.
export default function ContactForm({ accessKey, t }: { accessKey: string; t: Content["contact"]["form"] }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    data.append("access_key", accessKey);
    data.append("subject", "New message from your portfolio");
    data.append("from_name", "Portfolio");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const input =
    "w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-white placeholder:text-muted focus:border-accent focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="mt-6 grid max-w-2xl gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" required maxLength={100} placeholder={t.name} aria-label={t.name} className={input} />
        <input name="email" type="email" required maxLength={150} placeholder={t.email} aria-label={t.email} className={input} />
      </div>
      <textarea name="message" required rows={5} maxLength={3000} placeholder={t.message} aria-label={t.message} className={input} />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-500 disabled:opacity-60"
        >
          {status === "sending" ? t.sending : t.send}
        </button>
        <p role="status" className="text-sm">
          {status === "ok" && <span className="text-emerald-400">{t.ok}</span>}
          {status === "error" && <span className="text-rose-400">{t.error}</span>}
        </p>
      </div>
    </form>
  );
}
