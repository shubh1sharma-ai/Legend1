import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PracticeAreaCard } from "@/components/PracticeAreaCard";
import { practiceAreas, practiceCategories } from "@/lib/data/practice-areas";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  categoryLabel,
  localizePracticeAreas,
} from "@/lib/i18n/localize-practice";
import { buildPageMetadata } from "@/lib/seo/metadata";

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

  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            {dict.practiceAreas.eyebrow}
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            {dict.practiceAreas.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            {dict.practiceAreas.lead}
          </p>
        </Container>
      </section>

      {practiceCategories.map((category) => {
        const group = areas.filter((area) => area.category === category);
        return (
          <Section key={category}>
            <SectionHeading title={categoryLabel(category, dict)} />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.map((area) => (
                <PracticeAreaCard
                  key={area.slug}
                  area={area}
                  lang={lang}
                  categoryLabel={categoryLabel(area.category, dict)}
                  learnMore={lang === "hi" ? "और जानें" : "Learn more"}
                />
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}
