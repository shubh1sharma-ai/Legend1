import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { InsightCard } from "@/components/InsightCard";
import { getInsight, getInsights } from "@/lib/data/insights";

// Admin-managed content — rendered per-request rather than pre-built.
export const dynamic = "force-dynamic";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const insight = await getInsight(slug);
  if (!insight) return {};
  return {
    title: insight.title,
    description: insight.summary,
  };
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = await getInsight(slug);
  if (!insight) notFound();

  const allInsights = await getInsights();
  const related = allInsights.filter((i) => i.slug !== insight.slug).slice(0, 2);

  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            {insight.category}
          </p>
          <h1 className="mt-6 max-w-3xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            {insight.title}
          </h1>
          <p className="mt-6 text-sm text-white/60">{formatDate(insight.date)}</p>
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
            href="/insights"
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
              <InsightCard key={i.slug} insight={i} />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
