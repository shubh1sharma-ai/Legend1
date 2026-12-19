import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { InsightCard } from "@/components/InsightCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { SlugMark } from "@/components/media/Placeholders";
import { JsonLd } from "@/components/seo/JsonLd";
import { TextAction } from "@/components/ui/Action";
import { Container } from "@/components/ui/Container";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { getInsight, getInsights } from "@/lib/data/insights";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localePath } from "@/lib/i18n/path";
import { shouldUnoptimizeImage } from "@/lib/media";
import { articleJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/seo/site-url";
import { sanitizeInsightHtml } from "@/lib/sanitize-insight-html";

export const revalidate = 60;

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

/**
 * Macrostructure: 02 · Long Document (content family).
 *
 * Single column at `--measure`, no reveals, no sidebar. The summary runs as a
 * lede above the rule; the body follows at 1.7 line-height. An article should
 * read like an article.
 */
export default async function InsightPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;

  const [insight, dict] = await Promise.all([getInsight(slug), getDictionary(lang)]);
  if (!insight) notFound();

  const allInsights = await getInsights();
  const related = allInsights.filter((item) => item.slug !== insight.slug).slice(0, 2);
  const url = absoluteUrl(localePath(lang, `/insights/${insight.slug}`));

  const parsed = new Date(insight.date);
  const valid = !Number.isNaN(parsed.getTime());
  const formatted = valid
    ? parsed.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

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

      <PageHeader
        eyebrow={insight.category}
        title={insight.title}
        lede={insight.summary}
        meta={
          formatted ? (
            <time dateTime={parsed.toISOString().slice(0, 10)} className="tnum">
              {formatted}
            </time>
          ) : undefined
        }
        aside={
          <TextAction href={localePath(lang, "/insights")}>
            {dict.common.backTo.replace("{section}", dict.nav.insights)}
          </TextAction>
        }
      />

      <Section>
        <Container>
          <article className="max-w-[46rem]">
            <figure className="mb-2xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-paper-2">
                {insight.coverImageUrl ? (
                  <Image
                    src={insight.coverImageUrl}
                    alt=""
                    fill
                    priority
                    unoptimized={shouldUnoptimizeImage(insight.coverImageUrl)}
                    sizes="(min-width: 768px) 46rem, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <SlugMark slug={insight.slug} className="h-full w-full" />
                )}
              </div>
            </figure>

            <div className="prose-doc min-w-0 break-words">
              {insight.bodyFormat === "html" && typeof insight.body === "string" ? (
                <div
                  // eslint-disable-next-line react/no-danger
                  dangerouslySetInnerHTML={{
                    __html: sanitizeInsightHtml(insight.body),
                  }}
                />
              ) : (
                (Array.isArray(insight.body) ? insight.body : [insight.body]).map(
                  (paragraph, index) => <p key={index}>{paragraph}</p>
                )
              )}
            </div>

            <div className="mt-2xl">
              <Rule />
              <div className="mt-lg">
                <TextAction href={localePath(lang, "/insights")}>
                  {dict.common.backTo.replace("{section}", dict.nav.insights)}
                </TextAction>
              </div>
            </div>
          </article>
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section tone="paper-2" pad="tight">
          <Container>
            <h2 className="text-xl leading-tight opsz-display-s">{dict.insights.more}</h2>
            <div className="mt-xl max-w-[64rem]">
              {related.map((item, position) => (
                <InsightCard
                  key={item.slug}
                  insight={item}
                  lang={lang}
                  index={position}
                  readMore={dict.common.readMore}
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
