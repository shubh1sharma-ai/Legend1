import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { InsightCard } from "@/components/InsightCard";
import { getInsights } from "@/lib/data/insights";

// Admin-managed content — rendered per-request so newly published articles
// appear immediately without a rebuild.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Analysis and updates from Indo Legal Services' practice groups.",
};

export default async function InsightsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const insights = await getInsights();

  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            Insights
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            Analysis from our practice groups
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Perspectives on the regulatory and commercial developments
            shaping our clients&apos; decisions.
          </p>
        </Container>
      </section>

      <Section>
        <div className="max-w-4xl">
          {insights.map((insight) => (
            <InsightCard key={insight.slug} insight={insight} lang={lang} />
          ))}
        </div>
      </Section>
    </>
  );
}
