"use client";

import { useState, type ReactNode } from "react";

export default function ShowMore({ count, children }: { count: number; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {open && children}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group mx-auto mt-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-soft transition-colors duration-150 hover:text-ink"
      >
        {open ? "Show fewer" : `Show ${count} more ${count === 1 ? "project" : "projects"}`}
        <span aria-hidden className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          ↓
        </span>
      </button>
    </>
  );
}
