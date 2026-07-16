import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { InsightCard } from "@/components/InsightCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { getInsight, getInsights } from "@/lib/data/insights";
import { articleJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/seo/site-url";

export const revalidate = 60;

function formatDate(date: string, lang: Locale) {
  return new Date(date).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const insight = await getInsight(slug);
  if (!insight) return {};
  return buildPageMetadata({
    lang: raw,
    path: `/insights/${slug}`,
    title: insight.title,
    description: insight.summary,
    image: insight.coverImageUrl,
    type: "article",
  });
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const insight = await getInsight(slug);
  if (!insight) notFound();

  const allInsights = await getInsights();
  const related = allInsights.filter((i) => i.slug !== insight.slug).slice(0, 2);
  const url = absoluteUrl(localePath(lang, `/insights/${insight.slug}`));

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: insight.title,
          description: insight.summary,
          url,
          datePublished: insight.date,
          image: insight.coverImageUrl,
        })}
      />
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            {insight.category}
          </p>
          <h1 className="mt-6 max-w-3xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            {insight.title}
          </h1>
          <p className="mt-6 text-sm text-white/60">{formatDate(insight.date, lang)}</p>
        </Container>
      </section>

      <Section>
        <div className="mx-auto max-w-2xl space-y-5 text-base leading-relaxed text-ink/70">
          {insight.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-2xl">
          <Link
            href={localePath(lang, "/insights")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-brass-500"
          >
            ← Back to all insights
          </Link>
        </div>
      </Section>

      {related.length ? (
        <Section className="bg-white">
          <h2 className="font-serif text-2xl text-navy-950">More Insights</h2>
          <div className="mt-8 max-w-4xl">
            {related.map((i) => (
              <InsightCard key={i.slug} insight={i} lang={lang} />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
