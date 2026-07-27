import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { Action } from "@/components/ui/Action";
import { Container } from "@/components/ui/Container";
import { Rule } from "@/components/ui/Rule";
import { Section, SectionHead } from "@/components/ui/Section";
import { getOpenings } from "@/lib/data/careers";
import { getSite } from "@/lib/data/site";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localePath } from "@/lib/i18n/path";
import { jobPostingJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/seo/site-url";

export const revalidate = 60;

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
    path: "/careers",
    title: dict.careers.title,
    description: dict.careers.metaDescription,
  });
}

/**
 * Macrostructure: 10 · Specimen (marketing family).
 *
 * The "why work here" copy is drawn from the about-page values rather than a
 * second hardcoded list. The previous build kept a separate `reasons` array in
 * this file, in English only, which meant /hi showed English here and the two
 * lists could drift apart. One source, both locales.
 */
export default async function CareersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const [openings, site, dict] = await Promise.all([
    getOpenings(),
    getSite(),
    getDictionary(lang),
  ]);

  const posted = new Date().toISOString().slice(0, 10);

  return (
    <>
      {openings.map((opening) => (
        <JsonLd
          key={opening.slug}
          data={jobPostingJsonLd({
            title: opening.title,
            description: opening.description || opening.summary,
            datePosted: posted,
            employmentType: opening.type.toUpperCase().includes("PART")
              ? "PART_TIME"
              : "FULL_TIME",
            jobLocation: opening.location,
            url: absoluteUrl(localePath(lang, "/careers")),
          })}
        />
      ))}

      <PageHeader
        eyebrow={dict.careers.eyebrow}
        title={dict.careers.headline}
        lede={dict.careers.lead}
      />

      {/* ── Why here — reuses the firm's stated values ───────────────── */}
      <Section tone="ground" pad="loose">
        <Container>
          <SectionHead invert title={dict.about.valuesTitle} />
          <div className="mt-3xl grid gap-xl md:grid-cols-3 md:gap-2xl">
            {dict.about.values.map((value, position) => (
              <div
                key={value.title}
                data-reveal
                style={{ "--i": position } as React.CSSProperties}
              >
                <Rule tone="inverse" />
                <p className="tnum mt-md font-outlier text-xs text-accent-lift">
                  {String(position + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-sm text-balance text-lg leading-snug !text-on-ground opsz-display-s">
                  {value.title}
                </h3>
                <p className="mt-md text-pretty text-sm leading-relaxed text-on-ground-2">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── Openings ─────────────────────────────────────────────────── */}
      <Section>
        <Container>
          <h2 className="text-xl leading-tight opsz-display-s md:text-2xl">
            {dict.careers.openingsTitle}
          </h2>

          {openings.length === 0 ? (
            <>
              <div className="mt-md">
                <Rule tone="strong" />
              </div>
              <p className="mt-lg max-w-[52ch] text-pretty text-md text-ink-2">
                {dict.careers.empty}
              </p>
              <div className="mt-lg">
                <Action
                  href={`mailto:${site.email}?subject=${encodeURIComponent("Speculative application")}`}
                >
                  {dict.common.applyNow}
                </Action>
              </div>
            </>
          ) : (
            <div className="mt-xl">
              {openings.map((opening, position) => (
                <article
                  key={opening.slug}
                  data-reveal
                  style={{ "--i": Math.min(position, 5) } as React.CSSProperties}
                  className="grid gap-lg border-t border-rule py-xl md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-2xl"
                >
                  <div className="min-w-0">
                    <h3 className="text-balance text-lg leading-snug opsz-display-s md:text-xl">
                      {opening.title}
                    </h3>
                    <p className="mt-xs font-outlier text-xs uppercase tracking-[0.14em] text-ink-3">
                      {opening.type}
                      <span className="mx-xs text-rule-strong">·</span>
                      {opening.location}
                    </p>
                    <p className="mt-md max-w-[58ch] text-pretty leading-relaxed text-ink-2">
                      {opening.summary}
                    </p>
                  </div>

                  <Action
                    href={`mailto:${site.email}?subject=${encodeURIComponent(
                      `Application: ${opening.title}`
                    )}`}
                    variant="secondary"
                  >
                    {dict.common.applyNow}
                  </Action>
                </article>
              ))}
              <Rule />
              <p className="mt-lg max-w-[52ch] text-sm text-ink-3">
                {dict.careers.applyLead}
              </p>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
