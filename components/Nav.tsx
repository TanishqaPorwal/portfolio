"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { nav } from "@/content/site";

export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`/#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    // Re-bind whenever the page content changes (client-side navigation
    // between the homepage and case-study pages keeps this layout mounted).
    let bound: HTMLElement[] = [];
    const bind = () => {
      const sections = nav
        .map((n) => document.getElementById(n.href.split("#")[1] ?? ""))
        .filter((el): el is HTMLElement => el !== null);
      if (sections.length === bound.length && sections.every((s, i) => s === bound[i])) return;
      io.disconnect();
      sections.forEach((s) => io.observe(s));
      bound = sections;
      if (sections.length === 0) setActive("");
    };
    bind();
    const mo = new MutationObserver(bind);
    mo.observe(document.body, { childList: true, subtree: true });

    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 200) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200 ${
        scrolled ? "border-line bg-bg/80" : "border-transparent bg-bg/40"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1040px] items-center justify-between px-6">
        <Link href="/" className="font-mono text-xs tracking-tight text-ink-faint transition-colors hover:text-ink">
          tanishqa<span className="text-green">.</span>porwal
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-surface/80 p-1 shadow-soft">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active === item.href ? "location" : undefined}
                  className={`block rounded-full px-4 py-1.5 text-[15px] font-medium transition-colors duration-150 ${
                    active === item.href ? "bg-jitterbug text-ink" : "text-ink hover:bg-bg"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="rounded-full border border-line bg-surface px-4 py-1.5 text-[15px] font-medium text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-bg md:hidden">
          <ul className="mx-auto flex max-w-[1040px] flex-col px-6 py-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-base font-medium text-ink hover:text-green-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
