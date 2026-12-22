"use client";

import { useEffect, useRef } from "react";

/**
 * `line-draw` hero mark — Symmetrical Single-Stroke Scales of Justice.
 *
 * Uses native Web Animations API + `path.getTotalLength()` to get the EXACT
 * pixel length of the SVG path directly from the browser rendering engine.
 *
 * This guarantees:
 * 1. Path starts 100% hidden at t=0
 * 2. Draws smoothly in ONE continuous line from 0% to 100% over 8 seconds
 * 3. Never disappears or stays hidden if CSS keyframes fail to load
 */
export function HeroMark({ className = "" }: { className?: string }) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const showFullyDrawn = () => {
      path.style.strokeDashoffset = "0";
    };

    const runDraw = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const length = path.getTotalLength();

      if (!length) {
        showFullyDrawn();
        return;
      }

      if (reduced) {
        path.style.strokeDasharray = `${length}`;
        showFullyDrawn();
        return;
      }

      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;

      const animation = path.animate(
        [{ strokeDashoffset: `${length}` }, { strokeDashoffset: "0" }],
        {
          duration: 8000,
          easing: "cubic-bezier(0.25, 0.1, 0.25, 1)",
          fill: "forwards",
          delay: 200,
        }
      );

      animation.onfinish = showFullyDrawn;
      const failsafe = window.setTimeout(showFullyDrawn, 9000);

      return () => {
        animation.cancel();
        window.clearTimeout(failsafe);
      };
    };

    // getTotalLength() is 0 until the SVG has layout
    let cleanup: (() => void) | undefined;
    const frame = requestAnimationFrame(() => {
      cleanup = runDraw();
    });
    return () => {
      cancelAnimationFrame(frame);
      cleanup?.();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 240 260"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Single continuous unbroken stroke */}
        <path
          ref={pathRef}
          className="hero-mark__stroke"
          d="
            M 120 215
            C 100 215, 80 222, 80 225
            C 80 228, 160 228, 160 225
            C 160 222, 140 215, 120 215
            L 120 52
            C 111 52, 111 36, 120 36
            C 129 36, 129 52, 120 52
            C 95 50, 65 60, 50 78
            L 35 142
            C 35 162, 65 162, 65 142
            L 50 78
            C 85 60, 155 60, 190 78
            L 175 142
            C 175 162, 205 162, 205 142
            L 190 78
            C 175 60, 145 50, 120 52
            L 120 215
          "
          stroke="var(--color-accent)"
          strokeWidth="3.0"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Base grounding line */}
        <line
          x1="65"
          y1="240"
          x2="175"
          y2="240"
          stroke="var(--color-rule-strong)"
          strokeWidth="0.75"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
