import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { PracticeAreaCard } from "@/components/PracticeAreaCard";
import { Action, TextAction } from "@/components/ui/Action";
import { Container } from "@/components/ui/Container";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { SideNote, SideNoteList } from "@/components/ui/SideNote";
import { getPracticeArea, practiceAreas } from "@/lib/data/practice-areas";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  categoryLabel,
  localizePracticeArea,
  localizePracticeAreas,
} from "@/lib/i18n/localize-practice";
import { localePath } from "@/lib/i18n/path";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { practiceAreaPhoto } from "@/lib/site-images";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    practiceAreas.map((area) => ({ lang, slug: area.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const dict = await getDictionary(raw);
  const area = getPracticeArea(slug);
  if (!area) return {};
  const localized = localizePracticeArea(area, raw, dict);
  return buildPageMetadata({
    lang: raw,
    path: `/practice-areas/${slug}`,
    title: localized.name,
    description: localized.summary,
  });
}

/**
 * Macrostructure: 02 · Long Document (content family).
 *
 * Prose at `--measure` in the wide column, marginalia in the narrow one. No
 * reveals — the page is just there. The capability and forum lists moved out of
 * bordered boxes into ruled side notes so they read as annotation rather than
 * competing with the overview for attention.
 */
export default async function PracticeAreaPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const dict = await getDictionary(lang);
  const base = getPracticeArea(slug);
  if (!base) notFound();
  const area = localizePracticeArea(base, lang, dict);

  const related = localizePracticeAreas(
    practiceAreas.filter((a) => a.category === base.category && a.slug !== base.slug),
    lang,
    dict
  ).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={categoryLabel(base.category, dict)}
        title={area.name}
        lede={area.summary}
        aside={
          <TextAction href={localePath(lang, "/practice-areas")}>
            {dict.common.backTo.replace("{section}", dict.nav.practiceAreas)}
          </TextAction>
        }
        backgroundPhoto={practiceAreaPhoto(base.slug)}
      />

      <Section>
        <Container>
          <div className="grid gap-2xl lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-4xl">
            <div className="prose-doc">
              {area.overview.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <aside className="grid gap-xl self-start lg:sticky lg:top-[6rem]">
              <SideNote title={dict.practiceAreas.capabilities}>
                <SideNoteList items={area.capabilities} />
              </SideNote>

              {area.forums?.length ? (
                <SideNote title={dict.practiceAreas.forums}>
                  <SideNoteList items={area.forums} />
                </SideNote>
              ) : null}

              <div>
                <Action href={localePath(lang, "/contact")}>
                  {dict.practiceAreas.discussMatter}
                </Action>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section tone="paper-2" pad="tight">
          <Container>
            <h2 className="text-xl leading-tight opsz-display-s">
              {categoryLabel(base.category, dict)}
            </h2>
            <div className="mt-lg">
              {related.map((item, position) => (
                <PracticeAreaCard
                  key={item.slug}
                  area={item}
                  lang={lang}
                  index={position}
                  learnMore={dict.common.learnMore}
                />
              ))}
              <Rule />
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
