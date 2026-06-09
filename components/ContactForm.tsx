"use client";

import { useState } from "react";
import { siteConfig } from "@/content/site-config";

/**
 * Static landing contact form — no backend. On submit it composes a mailto:
 * to the studio so the message is never lost, and shows a confirmation.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`New enquiry from ${name || "the website"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${siteConfig.company.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const field =
    "w-full rounded-xl border border-primary/15 bg-bg/70 px-4 py-3 text-sm text-fg placeholder:text-primary/40 outline-none transition focus:border-primary/40";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={field} />
        <input name="email" type="email" required placeholder="Email" className={field} />
      </div>
      <textarea
        name="message"
        required
        rows={4}
        placeholder="Tell us about your event or space"
        className={field}
      />
      <button
        type="submit"
        className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-primary px-8 py-3.5 font-display text-base text-bg transition hover:opacity-90"
      >
        {sent ? "Opening your email…" : "Send enquiry"}
      </button>
    </form>
  );
}
