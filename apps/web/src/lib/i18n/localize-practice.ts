import type { PracticeArea } from "@/lib/data/practice-areas";
import type { Dictionary } from "./dictionary-types";
import type { Locale } from "./config";

export function localizePracticeArea(
  area: PracticeArea,
  lang: Locale,
  dict: Dictionary
): PracticeArea {
  if (lang === "en") return area;
  const t = dict.practiceAreas.areas[area.slug];
  if (!t) return area;
  return {
    ...area,
    name: t.name,
    summary: t.summary,
    overview: t.overview ?? area.overview,
    capabilities: t.capabilities ?? area.capabilities,
  };
}

export function localizePracticeAreas(
  areas: PracticeArea[],
  lang: Locale,
  dict: Dictionary
) {
  return areas.map((area) => localizePracticeArea(area, lang, dict));
}

export function categoryLabel(
  category: PracticeArea["category"],
  dict: Dictionary
) {
  return category === "Corporate & Transactional"
    ? dict.practiceAreas.corporate
    : dict.practiceAreas.disputes;
}
