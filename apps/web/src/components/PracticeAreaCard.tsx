import Link from "next/link";
import type { PracticeArea } from "@/lib/data/practice-areas";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";

export function PracticeAreaCard({
  area,
  lang,
  categoryLabel,
  learnMore = "Learn more",
}: {
  area: PracticeArea;
  lang: Locale;
  categoryLabel?: string;
  learnMore?: string;
}) {
  return (
    <Link
      href={localePath(lang, `/practice-areas/${area.slug}`)}
      className="group flex flex-col justify-between rounded-sm border border-line bg-white p-7 transition-colors hover:border-navy-950"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brass-500">
          {categoryLabel ?? area.category}
        </p>
        <h3 className="mt-3 font-serif text-xl text-navy-950">{area.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/65">{area.summary}</p>
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-950">
        {learnMore}
        <span
          className="transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        >
          →
        </span>
      </span>
    </Link>
  );
}
