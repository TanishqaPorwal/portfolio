"use client";

import { useState, type FormEvent } from "react";

// With NEXT_PUBLIC_FORMSPREE_ID set (a free Formspree form ID), notes are sent
// straight to the inbox. Without it, the form opens the visitor's email app
// with the note filled in.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

const field =
  "w-full rounded-xl border border-line bg-surface px-4 py-3.5 text-[16px] text-ink placeholder:text-ink-faint transition-[border-color,box-shadow] duration-150 focus:border-green-ink focus:outline-none focus:ring-2 focus:ring-green/20 aria-[invalid=true]:border-mandarin";

export default function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Record<string, string> = {};
    if (!name) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) next.email = "Please add a valid email.";
    if (!message) next.message = "Please write a short note.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus({ kind: "error", message: "Some fields need attention." });
      form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }

    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Note from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${from}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus({ kind: "sent", message: "Your email app should open with the note ready to send." });
      return;
    }

    setStatus({ kind: "sending", message: "Sending…" });
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: from, message }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: "sent", message: "Thanks, your note is on its way. I'll reply soon." });
    } catch {
      setStatus({ kind: "error", message: `That didn't send. Please email me at ${email}.` });
    }
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm text-[#a35a00]">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="sr-only">
            Your name
          </label>
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={field}
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor="cf-email" className="sr-only">
            Your email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Your email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={field}
          />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="sr-only">
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={6}
          placeholder="What would you like to talk about?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${field} resize-y`}
        />
        {err("message")}
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-bg transition-[transform,background-color,gap] duration-150 hover:-translate-y-0.5 hover:gap-3 hover:bg-green-ink disabled:opacity-60"
        >
          Send note <span aria-hidden>→</span>
        </button>
        <p className="font-mono text-xs text-ink-faint">
          {FORMSPREE_ID ? "goes straight to my inbox" : "opens your email app"}
        </p>
      </div>
      <p role="status" aria-live="polite" className="min-h-6 text-[15px] text-ink-soft">
        {status.kind !== "idle" && status.message}
      </p>
    </form>
  );
}
