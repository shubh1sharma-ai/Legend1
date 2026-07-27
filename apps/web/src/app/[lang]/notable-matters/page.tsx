import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { notableMatters } from "@/lib/data/notable-matters";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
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
    path: "/notable-matters",
    title: dict.notableMatters.title,
    description: dict.notableMatters.metaDescription,
  });
}

/**
 * Macrostructure: 13 · Index-First (browse family), grouped by year.
 *
 * The entries in lib/data/notable-matters.ts are deliberate placeholders: the
 * Bar Council of India's rules on advertising and solicitation restrict how a
 * firm may describe past matters, and that file's comment says specifics must
 * not be published without compliance review.
 *
 * A redesign that made those placeholders look like a polished list of real
 * results would defeat the point, so the page carries a standing notice while
 * every title still starts with "Add matter title". Remove the notice once the
 * data is reviewed and replaced — see design.md § Honest copy.
 */
export default async function NotableMattersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const dict = await getDictionary(lang);

  const awaitingReview = notableMatters.some((matter) =>
    /add matter title/i.test(matter.title)
  );

  const byYear = Array.from(
    notableMatters.reduce((map, matter) => {
      const list = map.get(matter.year) ?? [];
      list.push(matter);
      map.set(matter.year, list);
      return map;
    }, new Map<number, typeof notableMatters>())
  ).sort((a, b) => b[0] - a[0]);

  return (
    <>
      <PageHeader
        eyebrow={dict.notableMatters.eyebrow}
        title={dict.notableMatters.headline}
        lede={dict.notableMatters.lead}
      />

      <Section>
        <Container>
          {awaitingReview ? (
            <div className="mb-2xl max-w-[64ch] border-l-2 border-warn bg-warn-soft/60 py-md pl-lg">
              <p className="flex items-start gap-sm text-sm leading-relaxed text-ink-2">
                <span className="mt-3xs shrink-0 text-warn">
                  <Icon name="document" size={16} />
                </span>
                {dict.notableMatters.pendingReview}
              </p>
            </div>
          ) : null}

          {notableMatters.length === 0 ? (
            <p className="max-w-[52ch] text-md text-ink-3">{dict.notableMatters.empty}</p>
          ) : (
            byYear.map(([year, matters], groupIndex) => (
              <div key={year} className={groupIndex === 0 ? "" : "mt-3xl"}>
                <div className="flex items-baseline justify-between gap-md">
                  <h2 className="tnum text-xl leading-none opsz-display-s md:text-2xl">
                    {year}
                  </h2>
                  <span className="tnum font-outlier text-xs text-ink-3">
                    {String(matters.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-md">
                  <Rule tone="strong" />
                </div>

                <ul className="mt-lg">
                  {matters.map((matter, position) => (
                    <li
                      key={matter.slug}
                      data-reveal
                      style={{ "--i": Math.min(position, 5) } as React.CSSProperties}
                      className="grid gap-xs border-t border-rule py-lg first:border-t-0 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] md:gap-2xl"
                    >
                      <div className="min-w-0">
                        <h3 className="text-balance text-lg leading-snug opsz-display-s">
                          {matter.title}
                        </h3>
                        <p className="mt-sm max-w-[58ch] text-pretty leading-relaxed text-ink-2">
                          {matter.summary}
                        </p>
                      </div>
                      <p className="font-outlier text-xs uppercase tracking-[0.14em] text-ink-3 md:text-right">
                        {matter.practiceArea}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </Container>
      </Section>
    </>
  );
}
