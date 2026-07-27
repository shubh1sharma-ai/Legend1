"use client";

import { useEffect, useRef } from "react";

/**
 * `mark-drift` — the third and last motion primitive. Hero only, one instance
 * per site (design.md § Motion).
 *
 * Five planes of brand-tone blocks stacked on separate `translateZ` depths inside
 * a perspective container. Pointer position tilts the whole stack a few degrees;
 * because the planes sit at different depths they separate as it turns, which is
 * what reads as physical depth rather than as a rotating flat image.
 *
 * Deliberately NOT the logo. Hand-redrawing a firm's mark risks shipping a
 * subtly wrong version of their identity, so the real `logo.png` stays in the
 * masthead and this is an abstract composition using the same block vocabulary
 * and the same three tones. It is decorative and hidden from assistive tech.
 *
 * Implementation notes:
 * - Scroll-linked parallax is banned; this responds to pointer, not scroll.
 * - The listener is on the hero section, passive, and writes to a CSS custom
 *   property inside rAF. No React state, so pointer movement never re-renders.
 * - `prefers-reduced-motion` disables the listener entirely and the stack rests
 *   at its neutral angle.
 */
export function HeroMark({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Coarse pointers have no hover position to track, and tilting on touch
    // fights the scroll gesture.
    const fine = window.matchMedia("(pointer: fine)");
    if (reduced.matches || !fine.matches) return;

    const surface = host.closest<HTMLElement>("[data-mark-surface]") ?? host;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = surface.getBoundingClientRect();
        // -1 … 1 from the centre of the surface
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        host.style.setProperty("--tilt-y", `${(x * 13).toFixed(2)}deg`);
        host.style.setProperty("--tilt-x", `${(-y * 9).toFixed(2)}deg`);
      });
    };

    const onLeave = () => {
      host.style.setProperty("--tilt-y", "0deg");
      host.style.setProperty("--tilt-x", "0deg");
    };

    surface.addEventListener("pointermove", onMove, { passive: true });
    surface.addEventListener("pointerleave", onLeave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      surface.removeEventListener("pointermove", onMove);
      surface.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`mark-drift pointer-events-none select-none ${className}`}
    >
      <div className="mark-drift__stage">
        {/* far — the sparse hairline grid the whole thing sits on */}
        <div className="mark-drift__plane" style={{ "--z": "-70px" } as React.CSSProperties}>
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <g stroke="var(--color-rule)" strokeWidth="0.75">
              {[40, 80, 120, 160].map((v) => (
                <line key={`h${v}`} x1="0" y1={v} x2="200" y2={v} />
              ))}
              {[40, 80, 120, 160].map((v) => (
                <line key={`v${v}`} x1={v} y1="0" x2={v} y2="200" />
              ))}
            </g>
          </svg>
        </div>

        {/* charcoal slabs */}
        <div className="mark-drift__plane" style={{ "--z": "-24px" } as React.CSSProperties}>
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <rect x="26" y="30" width="34" height="30" fill="var(--color-ink)" />
            <rect x="26" y="70" width="34" height="100" fill="var(--color-ink)" />
          </svg>
        </div>

        {/* sage — the logo's third tone, the one the old site never used */}
        <div className="mark-drift__plane" style={{ "--z": "8px" } as React.CSSProperties}>
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <rect x="70" y="30" width="36" height="140" fill="var(--color-sage)" />
            <rect x="106" y="130" width="46" height="40" fill="var(--color-sage)" />
          </svg>
        </div>

        {/* teal — the landmark, and the only saturated plane */}
        <div className="mark-drift__plane" style={{ "--z": "42px" } as React.CSSProperties}>
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <rect x="116" y="30" width="58" height="34" fill="var(--color-accent)" />
            <rect x="140" y="64" width="34" height="52" fill="var(--color-accent)" />
            <rect x="116" y="116" width="58" height="14" fill="var(--color-sage)" />
          </svg>
        </div>

        {/* near — a single hairline crossing the stack, to register the depth */}
        <div className="mark-drift__plane" style={{ "--z": "76px" } as React.CSSProperties}>
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <line
              x1="10"
              y1="182"
              x2="190"
              y2="182"
              stroke="var(--color-accent)"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      <style>{`
        .mark-drift {
          --tilt-x: 0deg;
          --tilt-y: 0deg;
          perspective: 900px;
          perspective-origin: 50% 45%;
        }
        .mark-drift__stage {
          position: relative;
          width: 100%;
          aspect-ratio: 1;
          transform-style: preserve-3d;
          transform: rotateX(calc(var(--tilt-x) + 4deg)) rotateY(calc(var(--tilt-y) - 9deg));
          transition: transform 600ms var(--ease-out);
        }
        .mark-drift__plane {
          position: absolute;
          inset: 0;
          transform-style: preserve-3d;
          transform: translateZ(var(--z));
        }
        @media (prefers-reduced-motion: reduce) {
          .mark-drift__stage {
            transform: none;
            transition: none;
          }
          .mark-drift__plane {
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
