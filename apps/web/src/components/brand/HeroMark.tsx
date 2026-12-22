/**
 * Scales of justice (tarāzu) — static SVG, SSR-visible (no dash animation).
 */
export function HeroMark({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`hero-mark pointer-events-none absolute inset-4 z-10 sm:inset-5 ${className}`}
    >
      <svg
        viewBox="0 0 240 260"
        className="hero-mark__svg h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
      >
        <path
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
          stroke="#7ad9cc"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="65"
          y1="240"
          x2="175"
          y2="240"
          stroke="#9de8df"
          strokeWidth={1}
          strokeLinecap="round"
          opacity={0.65}
        />
      </svg>
    </div>
  );
}