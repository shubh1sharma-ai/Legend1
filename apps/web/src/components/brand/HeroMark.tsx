"use client";

import { useEffect, useRef } from "react";

const PATH_D = `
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
`;

/**
 * Large scales of justice with a one-time line-draw (SSR shows full stroke; draw is opt-in).
 */
export function HeroMark({ className = "" }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const path = root.querySelector<SVGPathElement>(".hero-mark__stroke");
    if (!path) return;

    const reveal = () => {
      path.style.strokeDasharray = "none";
      path.style.strokeDashoffset = "0";
      root.classList.remove("is-animating");
      root.classList.add("is-drawn");
    };

    const onEnd = () => reveal();
    path.addEventListener("animationend", onEnd);
    const failsafe = window.setTimeout(reveal, 9500);

    const frame = requestAnimationFrame(() => {
      root.classList.add("is-animating");
    });

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(failsafe);
      path.removeEventListener("animationend", onEnd);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`hero-mark pointer-events-none absolute inset-0 z-10 select-none ${className}`}
    >
      <svg
        viewBox="0 0 240 260"
        className="hero-mark__svg h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
      >
        <path
          pathLength={1}
          className="hero-mark__stroke"
          d={PATH_D}
          stroke="#7ad9cc"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="65"
          y1="240"
          x2="175"
          y2="240"
          stroke="#9de8df"
          strokeWidth={1.25}
          strokeLinecap="round"
          opacity={0.7}
        />
      </svg>
    </div>
  );
}