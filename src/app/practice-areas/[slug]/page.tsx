import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PracticeAreaCard } from "@/components/PracticeAreaCard";
import { getPracticeArea, practiceAreas } from "@/lib/data/practice-areas";

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) return {};
  return {
    title: area.name,
    description: area.summary,
  };
}

export default async function PracticeAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) notFound();

  const related = practiceAreas
    .filter((a) => a.category === area.category && a.slug !== area.slug)
    .slice(0, 3);

  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            {area.category}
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
              <h2 className="font-serif text-lg text-navy-950">What We Do</h2>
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
                  Where We Appear
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-ink/70">
                  {area.forums.map((forum) => (
                    <li key={forum}>{forum}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-brass-500"
            >
              Discuss a matter in this area →
            </Link>
          </div>
        </div>
      </Section>

      {related.length ? (
        <Section className="bg-white">
          <h2 className="font-serif text-2xl text-navy-950">
            Related Practice Areas
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <PracticeAreaCard key={a.slug} area={a} />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
