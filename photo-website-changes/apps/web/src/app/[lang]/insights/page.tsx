import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightGridCard } from "@/components/attorna/InsightGridCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getInsights } from "@/lib/data/insights";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { pageHeaderPhotos } from "@/lib/site-images";

// Admin-managed content — rendered per-request so newly published articles
// appear immediately without a rebuild.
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
    path: "/insights",
    title: dict.insights.title,
    description: dict.insights.metaDescription,
  });
}

/** Macrostructure: 13 · Index-First (browse family). */
export default async function InsightsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const [insights, dict] = await Promise.all([getInsights(), getDictionary(lang)]);

  return (
    <>
      <PageHeader
        eyebrow={dict.insights.eyebrow}
        title={dict.insights.headline}
        lede={dict.insights.lead}
        meta={
          insights.length > 0 ? (
            <span className="tnum font-outlier text-xs uppercase tracking-[0.14em]">
              {dict.insights.articleCount.replace("{count}", String(insights.length))}
            </span>
          ) : undefined
        }
        backgroundPhoto={pageHeaderPhotos.insights}
      />

      <Section>
        <Container>
          {insights.length === 0 ? (
            <p className="max-w-[52ch] text-md text-ink-3">{dict.insights.empty}</p>
          ) : (
            <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
              {insights.map((insight, position) => (
                <InsightGridCard
                  key={insight.slug}
                  insight={insight}
                  lang={lang}
                  index={position}
                  readMore={dict.common.readMore}
                />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
