import Image from "next/image";
import Link from "next/link";
import { SlugMark } from "@/components/media/Placeholders";
import { Icon } from "@/components/ui/Icon";
import type { Insight } from "@/lib/data/insights";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { shouldUnoptimizeImage } from "@/lib/media";

export function InsightGridCard({
  insight,
  lang,
  readMore,
  index = 0,
}: {
  insight: Insight;
  lang: Locale;
  readMore: string;
  index?: number;
}) {
  const href = localePath(lang, `/insights/${insight.slug}`);
  const parsed = new Date(insight.date);
  const valid = !Number.isNaN(parsed.getTime());
  const formatted = valid
    ? parsed.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <article
      data-reveal
      style={{ "--i": index } as React.CSSProperties}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-rule bg-paper transition-colors duration-200 hover:border-accent hover:shadow-subtle"
    >
      <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-2">
          {insight.coverImageUrl ? (
            <Image
              src={insight.coverImageUrl}
              alt=""
              fill
              unoptimized={shouldUnoptimizeImage(insight.coverImageUrl)}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          ) : (
            <SlugMark slug={insight.slug} className="h-full w-full" />
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-lg">
        <div className="flex flex-wrap items-center gap-x-sm gap-y-1 text-xs text-ink-3">
          <span className="font-outlier uppercase tracking-[0.12em] text-accent-deep">
            {insight.category}
          </span>
          {formatted ? (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={parsed.toISOString().slice(0, 10)} className="tnum">
                {formatted}
              </time>
            </>
          ) : null}
        </div>
        <h3 className="mt-sm text-balance text-lg leading-snug opsz-display-s">
          <Link
            href={href}
            className="underline decoration-transparent decoration-1 underline-offset-[0.2em] transition-[text-decoration-color] duration-150 group-hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            {insight.title}
          </Link>
        </h3>
        <p className="mt-sm line-clamp-3 flex-1 text-pretty text-sm leading-relaxed text-ink-2">
          {insight.summary}
        </p>
        <Link
          href={href}
          className="mt-md inline-flex items-center gap-2xs text-sm font-medium text-accent-deep"
        >
          {readMore}
          <Icon name="arrow-right" size={14} />
        </Link>
      </div>
    </article>
  );
}
