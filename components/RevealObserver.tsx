"use client";

import { useEffect } from "react";

// Watches every [data-reveal] element and adds .is-visible once it scrolls
// into view. Each element animates once. Elements added to the page later
// (streamed sections, "Show more" content) are picked up too.
// Styles live in globals.css.
export default function RevealObserver() {
  useEffect(() => {
    const reveal = (el: Element) => el.classList.add("is-visible");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(reveal);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    const watched = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    };

    // Start only after the page has loaded and the browser is idle, so React
    // has finished hydrating. Adding classes to server-rendered elements before
    // hydration causes a mismatch warning.
    const mo = new MutationObserver(scan);
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      scan();
      mo.observe(document.body, { childList: true, subtree: true });
    };
    const idle = () =>
      "requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 500 }) : setTimeout(start, 50);

    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });

    return () => {
      window.removeEventListener("load", idle);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
