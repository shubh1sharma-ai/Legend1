import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightCard } from "@/components/InsightCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { getInsights } from "@/lib/data/insights";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";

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
      />

      <Section>
        <Container>
          {insights.length === 0 ? (
            <p className="max-w-[52ch] text-md text-ink-3">{dict.insights.empty}</p>
          ) : (
            <div className="max-w-[64rem]">
              {insights.map((insight, position) => (
                <InsightCard
                  key={insight.slug}
                  insight={insight}
                  lang={lang}
                  index={Math.min(position, 5)}
                  readMore={dict.common.readMore}
                />
              ))}
              <Rule />
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
