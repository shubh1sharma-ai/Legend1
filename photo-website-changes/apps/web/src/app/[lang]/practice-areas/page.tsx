import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { PracticeAreaTile } from "@/components/attorna/PracticeAreaTile";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { practiceAreas, practiceCategories } from "@/lib/data/practice-areas";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { categoryLabel, localizePracticeAreas } from "@/lib/i18n/localize-practice";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { pageHeaderPhotos } from "@/lib/site-images";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = await getDictionary(raw);
  return buildPageMetadata({
    lang: raw,
    path: "/practice-areas",
    title: dict.practiceAreas.title,
    description: dict.practiceAreas.metaDescription,
  });
}

/**
 * Macrostructure: 13 · Index-First (browse family).
 *
 * The list is the page. Previously this was two three-up grids of bordered
 * cards; a firm's practice list is an index, and an index is a set of ruled
 * rows. Numbering runs continuously across both categories so the ordinals mean
 * something — position in the firm's practice index, not a decorative counter.
 */
export default async function PracticeAreasPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const dict = await getDictionary(lang);
  const areas = localizePracticeAreas(practiceAreas, lang, dict);

  // Ordinals run continuously across both categories, so they read as position
  // in the firm's practice index rather than restarting per group. Each group's
  // starting offset is derived from the groups before it — no counter mutated
  // during render, which is neither concurrent-safe nor allowed by React's
  // immutability lint.
  const groups = practiceCategories
    .map((category) => ({
      category,
      members: areas.filter((area) => area.category === category),
    }))
    .filter((group) => group.members.length > 0)
    .map((group, index, all) => ({
      ...group,
      offset: all
        .slice(0, index)
        .reduce((total, previous) => total + previous.members.length, 0),
    }));

  return (
    <>
      <PageHeader
        eyebrow={dict.practiceAreas.eyebrow}
        title={dict.practiceAreas.headline}
        lede={dict.practiceAreas.lead}
        meta={
          <span className="tnum font-outlier text-xs uppercase tracking-[0.14em]">
            {areas.length} {dict.nav.practiceAreas}
          </span>
        }
        backgroundPhoto={pageHeaderPhotos["practice-areas"]}
      />

      {groups.map(({ category, members, offset }, categoryIndex) => (
        <Section
          key={category}
          pad={categoryIndex === 0 ? "default" : "tight"}
          tone={categoryIndex % 2 === 1 ? "paper-2" : "paper"}
        >
          <Container>
            <h2 className="text-xl leading-tight opsz-display-s md:text-2xl">
              {categoryLabel(category, dict)}
            </h2>

            <div className="mt-xl grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
              {members.map((area, position) => (
                <PracticeAreaTile
                  key={area.slug}
                  area={area}
                  lang={lang}
                  index={offset + position}
                  learnMore={dict.common.learnMore}
                />
              ))}
            </div>
          </Container>
        </Section>
      ))}
    </>
  );
}
