import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { PracticeArea } from "@/lib/data/practice-areas";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";

/**
 * A practice area as an index row.
 *
 * The previous build rendered these as a three-up grid of equal bordered cards
 * with an eyebrow, a heading and a two-line body — Hallmark's canonical
 * feature-grid tell, and slop-test gate 3. A firm's practice list is an index,
 * so it is set as one: a numbered row, a rule, a name at display size, and a
 * summary that gets room to be a real sentence.
 *
 * The number is ordinal and genuinely so (position in the practice index), which
 * is the one case where numbering is permitted.
 */
export function PracticeAreaCard({
  area,
  lang,
  categoryLabel,
  learnMore,
  ordinal,
  index = 0,
}: {
  area: PracticeArea;
  lang: Locale;
  categoryLabel?: string;
  learnMore: string;
  /** 1-based position in the index. Omit to hide the numeral. */
  ordinal?: number;
  index?: number;
}) {
  return (
    <Link
      href={localePath(lang, `/practice-areas/${area.slug}`)}
      data-reveal
      style={{ "--i": index } as React.CSSProperties}
      className="group block border-t border-rule py-lg transition-colors duration-[220ms] ease-out hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-md gap-y-xs md:gap-x-lg">
        {ordinal === undefined ? (
          <span />
        ) : (
          <span className="tnum font-outlier text-xs text-ink-3 md:text-sm">
            {String(ordinal).padStart(2, "0")}
          </span>
        )}

        <div className="min-w-0">
          <h3 className="text-balance text-lg leading-snug opsz-display-s transition-colors duration-[120ms] ease-out group-hover:text-accent-deep md:text-xl">
            {area.name}
          </h3>
          <p className="mt-xs max-w-[58ch] text-pretty text-sm leading-relaxed text-ink-2">
            {area.summary}
          </p>
          {categoryLabel ? (
            <p className="mt-sm font-outlier text-xs uppercase tracking-[0.14em] text-ink-3">
              {categoryLabel}
            </p>
          ) : null}
        </div>

        <span className="hidden items-center gap-2xs whitespace-nowrap text-sm font-medium text-accent-deep opacity-0 transition-opacity duration-[220ms] ease-out group-hover:opacity-100 group-focus-visible:opacity-100 md:inline-flex">
          {learnMore}
          <Icon name="arrow-right" size={15} />
        </span>
      </div>
    </Link>
  );
}
