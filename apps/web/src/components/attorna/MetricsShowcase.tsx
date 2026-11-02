import { Container } from "@/components/ui/Container";
import type { SiteMetric } from "@/lib/data/metrics";

/**
 * Attorna-style stats: large numerals on a floating panel that overlaps the hero.
 * Renders nothing when the CMS has no metrics (no invented numbers).
 */
export function MetricsShowcase({ metrics }: { metrics: SiteMetric[] }) {
  if (metrics.length === 0) return null;

  return (
    <div className="relative z-raised -mt-14 mb-2xl md:-mt-20 md:mb-3xl">
      <Container>
        <div
          className="grid gap-0 overflow-hidden rounded-card border border-rule bg-paper shadow-raised sm:grid-cols-2 lg:grid-cols-4"
          data-reveal
          style={{ "--i": 2 } as React.CSSProperties}
        >
          {metrics.map((metric, index) => (
            <div
              key={metric.key}
              className={`px-xl py-xl md:py-2xl ${
                index > 0 ? "border-t border-rule sm:border-t-0 sm:border-l" : ""
              } ${index >= 2 ? "sm:border-t sm:border-l-0 lg:border-t-0 lg:border-l" : ""}`}
            >
              <p className="tnum font-display text-4xl leading-none text-ink opsz-display md:text-5xl">
                {metric.value}
              </p>
              <p className="mt-sm max-w-[16ch] text-pretty text-sm leading-snug text-ink-3">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
