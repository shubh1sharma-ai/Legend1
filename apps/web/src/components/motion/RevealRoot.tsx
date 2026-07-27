"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * The whole site's scroll-reveal machinery: one client component, mounted once
 * in the locale layout.
 *
 * Pages opt in by putting `data-reveal` (or `data-rule-draw`) on an element they
 * already render — no wrapper component, no `"use client"` boundary pushed down
 * into page trees. That matters: every section that had to be a client component
 * just to fade in would drag its subtree out of RSC for the sake of 8px of motion.
 *
 * One shared IntersectionObserver handles every element on the page, and each
 * element is unobserved the moment it fires. Reveal is once, never a toggle —
 * content that re-hides on scroll-up is a tell, not a feature.
 *
 * Hidden state lives behind `html.js` (set by the boot script in the root
 * layout), so if this never runs the page renders fully visible.
 */
export function RevealRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js")) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal], [data-rule-draw]")
    ).filter((el) => el.dataset.shown !== "true");

    if (targets.length === 0) return;

    // No IntersectionObserver (or reduced motion): show everything immediately
    // rather than leaving it at opacity 0 forever.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof IntersectionObserver === "undefined" || reduced) {
      for (const el of targets) el.dataset.shown = "true";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.shown = "true";
          observer.unobserve(entry.target);
        }
      },
      // Fire a little before the element reaches the fold, and don't wait for the
      // whole of a tall section to be on screen.
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );

    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
