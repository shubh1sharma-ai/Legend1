import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { PracticeArea } from "@/lib/data/practice-areas";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";

export function PracticeAreaTile({
  area,
  lang,
  learnMore,
  index = 0,
}: {
  area: PracticeArea;
  lang: Locale;
  learnMore: string;
  index?: number;
}) {
  return (
    <Link
      href={localePath(lang, `/practice-areas/${area.slug}`)}
      data-reveal
      style={{ "--i": index } as React.CSSProperties}
      className="group flex h-full min-h-[16rem] flex-col rounded-card border border-rule bg-paper p-xl shadow-whisper transition-[border-color,box-shadow,transform] duration-300 hover:border-accent hover:shadow-raised hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
    >
      <span
        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink transition-colors duration-300 group-hover:bg-accent-deep"
        aria-hidden="true"
      >
        <Icon name="document" size={20} />
      </span>
      <h3 className="mt-lg text-balance text-lg leading-snug text-ink opsz-display-s md:text-xl">
        {area.name}
      </h3>
      <p className="mt-sm line-clamp-3 flex-1 text-pretty text-sm leading-relaxed text-ink-2">
        {area.summary}
      </p>
      <span className="mt-lg inline-flex items-center gap-2xs text-sm font-semibold text-accent-deep">
        {learnMore}
        <Icon name="arrow-right" size={14} />
      </span>
    </Link>
  );
}
