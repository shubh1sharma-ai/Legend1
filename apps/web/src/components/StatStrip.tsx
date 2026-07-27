import { Container } from "@/components/ui/Container";
import type { SiteMetric } from "@/lib/data/metrics";

/**
 * T4 · Numbered stat strip — and the honesty rule that governs it.
 *
 * Renders **only** from SiteMetric rows entered in the admin. If the CMS has no
 * metrics, this returns null and the section does not exist.
 *
 * The previous build shipped hardcoded fallbacks ("5 Courts & Tribunals",
 * "1 Office, Pan-India Reach") that appeared whenever the API was empty or
 * unreachable. Those numbers were invented. Fabricated proof on a law firm's
 * homepage is worse than an absent section, so the fallback is deliberately gone
 * rather than replaced — see design.md § Honest copy.
 *
 * Add or edit these at /metrics in the admin.
 */
export function StatStrip({
  metrics,
  tone = "paper",
}: {
  metrics: SiteMetric[];
  tone?: "paper" | "ground";
}) {
  if (metrics.length === 0) return null;

  const inverse = tone === "ground";

  return (
    <div className={inverse ? "border-t border-on-ground-rule" : "border-t border-rule"}>
      <Container>
        <dl className="grid grid-cols-2 md:grid-cols-4">
          {metrics.map((metric, position) => (
            <div
              key={metric.key}
              data-reveal
              style={{ "--i": position } as React.CSSProperties}
              className={`py-lg md:py-xl ${
                // Rules between cells, not around them — no card grid.
                inverse
                  ? "border-on-ground-rule [&:nth-child(n+3)]:border-t md:[&:nth-child(n+2)]:border-l md:[&:nth-child(n+3)]:border-t-0"
                  : "border-rule [&:nth-child(n+3)]:border-t md:[&:nth-child(n+2)]:border-l md:[&:nth-child(n+3)]:border-t-0"
              } [&:nth-child(even)]:border-l [&:nth-child(even)]:pl-lg md:[&:nth-child(even)]:pl-xl md:[&:nth-child(n+2)]:pl-xl`}
            >
              <dd
                className={`tnum font-display text-3xl leading-none opsz-display ${
                  inverse ? "text-on-ground" : "text-ink"
                }`}
              >
                {metric.value}
              </dd>
              <dt
                className={`mt-sm text-pretty text-sm leading-snug ${
                  inverse ? "text-on-ground-2" : "text-ink-3"
                }`}
              >
                {metric.label}
              </dt>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}
