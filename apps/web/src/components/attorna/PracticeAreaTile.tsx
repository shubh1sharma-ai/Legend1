import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { PracticeArea } from "@/lib/data/practice-areas";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { practiceAreaPhoto } from "@/lib/site-images";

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
  const photo = practiceAreaPhoto(area.slug);

  return (
    <Link
      href={localePath(lang, `/practice-areas/${area.slug}`)}
      data-reveal
      style={{ "--i": index } as React.CSSProperties}
      className="group flex h-full min-h-[16rem] flex-col overflow-hidden rounded-card border border-rule bg-paper shadow-whisper transition-[border-color,box-shadow,transform] duration-300 hover:border-accent hover:shadow-raised hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
    >
      <div className="relative aspect-[16/10] w-full shrink-0 bg-paper-2">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-1 flex-col p-xl">
      <h3 className="text-balance text-lg leading-snug text-ink opsz-display-s md:text-xl">
        {area.name}
      </h3>
      <p className="mt-sm line-clamp-3 flex-1 text-pretty text-sm leading-relaxed text-ink-2">
        {area.summary}
      </p>
      <span className="mt-lg inline-flex items-center gap-2xs text-sm font-semibold text-accent-deep">
        {learnMore}
        <Icon name="arrow-right" size={14} />
      </span>
      </div>
    </Link>
  );
}
