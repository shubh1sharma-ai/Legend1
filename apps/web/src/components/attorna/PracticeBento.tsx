import { PracticeAreaTile } from "@/components/attorna/PracticeAreaTile";
import type { PracticeArea } from "@/lib/data/practice-areas";
import type { Locale } from "@/lib/i18n/config";

/**
 * Balanced practice grid — 3×2 on desktop so no orphan cards (the old 6+3+3
 * bento left a hole when six areas were shown).
 */
export function PracticeBento({
  areas,
  lang,
  learnMore,
}: {
  areas: PracticeArea[];
  lang: Locale;
  learnMore: string;
}) {
  if (areas.length === 0) return null;

  return (
    <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
      {areas.map((area, index) => (
        <PracticeAreaTile
          key={area.slug}
          area={area}
          lang={lang}
          learnMore={learnMore}
          index={index}
        />
      ))}
    </div>
  );
}
