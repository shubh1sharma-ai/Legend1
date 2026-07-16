import Link from "next/link";
import type { Insight } from "@/lib/data/insights";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";

function formatDate(date: string, lang: Locale) {
  return new Date(date).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function InsightCard({
  insight,
  lang,
  readMore = "Read more →",
}: {
  insight: Insight;
  lang: Locale;
  readMore?: string;
}) {
  return (
    <article className="flex flex-col border-t border-line py-8 first:border-t-0 first:pt-0">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brass-500">
        {insight.category}
      </p>
      <Link href={localePath(lang, `/insights/${insight.slug}`)} className="group">
        <h3 className="mt-3 font-serif text-xl text-navy-950 transition-colors group-hover:text-brass-500 md:text-2xl">
          {insight.title}
        </h3>
      </Link>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
        {insight.summary}
      </p>
      <div className="mt-4 flex items-center gap-4">
        <p className="text-xs text-ink/45">{formatDate(insight.date, lang)}</p>
        <Link
          href={localePath(lang, `/insights/${insight.slug}`)}
          className="text-xs font-semibold text-navy-950 hover:text-brass-500"
        >
          {readMore}
        </Link>
      </div>
    </article>
  );
}
