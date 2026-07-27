import Image from "next/image";
import Link from "next/link";
import { SlugMark } from "@/components/media/Placeholders";
import { Icon } from "@/components/ui/Icon";
import type { Insight } from "@/lib/data/insights";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { shouldUnoptimizeImage } from "@/lib/media";

/**
 * An insight as a ruled index row: thumbnail, category, title, summary, date.
 *
 * A row rather than a card because an insights list is an index, and because
 * rows let the title run at a readable display size instead of being squeezed
 * into a three-up grid. The hairline between rows is the divider.
 *
 * Dates are `<time>` with a machine-readable `dateTime`, and set in tabular
 * figures so a column of them aligns.
 */
export function InsightCard({
  insight,
  lang,
  readMore,
  index = 0,
  compact = false,
}: {
  insight: Insight;
  lang: Locale;
  readMore: string;
  index?: number;
  /** Drops the thumbnail — for narrow columns such as a related-articles rail. */
  compact?: boolean;
}) {
  const href = localePath(lang, `/insights/${insight.slug}`);
  const parsed = new Date(insight.date);
  const valid = !Number.isNaN(parsed.getTime());
  const formatted = valid
    ? parsed.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <article
      data-reveal
      style={{ "--i": index } as React.CSSProperties}
      className="group border-t border-rule py-xl first:border-t-0 first:pt-0"
    >
      <div
        className={
          compact
            ? ""
            : "grid gap-lg sm:grid-cols-[minmax(0,9rem)_minmax(0,1fr)] md:gap-xl"
        }
      >
        {compact ? null : (
          <Link href={href} tabIndex={-1} aria-hidden="true" className="hidden sm:block">
            <div className="relative aspect-[5/6] w-full overflow-hidden bg-paper-2">
              {insight.coverImageUrl ? (
                <Image
                  src={insight.coverImageUrl}
                  alt=""
                  fill
                  unoptimized={shouldUnoptimizeImage(insight.coverImageUrl)}
                  sizes="9rem"
                  className="object-cover"
                />
              ) : (
                <SlugMark slug={insight.slug} className="h-full w-full" />
              )}
            </div>
          </Link>
        )}

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-md gap-y-2xs">
            <p className="font-outlier text-xs uppercase tracking-[0.14em] text-accent-deep">
              {insight.category}
            </p>
            {formatted ? (
              <time
                dateTime={parsed.toISOString().slice(0, 10)}
                className="tnum text-xs text-ink-3"
              >
                {formatted}
              </time>
            ) : null}
          </div>

          <h3 className="mt-sm text-balance text-xl leading-tight opsz-display-s md:text-2xl">
            <Link
              href={href}
              className="underline decoration-transparent decoration-1 underline-offset-[0.25em] transition-[text-decoration-color] duration-[120ms] ease-out group-hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              {insight.title}
            </Link>
          </h3>

          <p className="mt-md max-w-[62ch] text-pretty leading-relaxed text-ink-2">
            {insight.summary}
          </p>

          <Link
            href={href}
            tabIndex={-1}
            className="mt-md inline-flex items-center gap-2xs text-sm font-medium text-accent-deep"
          >
            {readMore}
            <Icon
              name="arrow-right"
              size={15}
              className="transition-transform duration-[120ms] ease-out group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
