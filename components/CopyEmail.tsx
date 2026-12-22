"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copiedAt, setCopiedAt] = useState<number | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedAt(Date.now());
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="rounded-full border border-rule bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft transition-colors duration-150 hover:border-ink hover:text-ink"
      >
        Copy
      </button>
      {copiedAt && (
        <div
          key={copiedAt}
          role="status"
          onAnimationEnd={() => setCopiedAt(null)}
          className="toast fixed bottom-8 left-1/2 z-50 rounded-full bg-ink px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-bg shadow-lift"
        >
          Email copied
        </div>
      )}
    </>
  );
}
