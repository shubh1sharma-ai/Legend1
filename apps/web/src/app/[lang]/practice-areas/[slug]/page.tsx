import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PracticeAreaCard } from "@/components/PracticeAreaCard";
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
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            {categoryLabel(base.category, dict)}
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            {area.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            {area.summary}
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div className="space-y-5 text-base leading-relaxed text-ink/70">
            {area.overview.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="space-y-8">
            <div className="rounded-sm border border-line bg-white p-7">
              <h2 className="font-serif text-lg text-navy-950">
                {dict.practiceAreas.capabilities}
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/70">
                {area.capabilities.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brass-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {area.forums?.length ? (
              <div className="rounded-sm border border-line bg-white p-7">
                <h2 className="font-serif text-lg text-navy-950">
                  {dict.practiceAreas.forums}
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-ink/70">
                  {area.forums.map((forum) => (
                    <li key={forum}>{forum}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <Link
              href={localePath(lang, "/contact")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-brass-500"
            >
              {dict.practiceAreas.discussMatter} →
            </Link>
          </div>
        </div>
      </Section>

      {related.length ? (
        <Section className="bg-white">
          <h2 className="font-serif text-2xl text-navy-950">
            {lang === "hi" ? "संबंधित प्रैक्टिस क्षेत्र" : "Related Practice Areas"}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <PracticeAreaCard
                key={a.slug}
                area={a}
                lang={lang}
                categoryLabel={categoryLabel(a.category, dict)}
                learnMore={lang === "hi" ? "और जानें" : "Learn more"}
              />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
