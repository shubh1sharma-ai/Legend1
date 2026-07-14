import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PracticeAreaCard } from "@/components/PracticeAreaCard";
import { practiceAreas, practiceCategories } from "@/lib/data/practice-areas";

export const metadata: Metadata = {
  title: "Practice Areas",
  description:
    "Indo Legal Services advises on corporate and transactional matters as well as disputes and regulatory enforcement across India.",
};

export default function PracticeAreasPage() {
  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            Practice Areas
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            Advice across the full commercial lifecycle
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            From structuring a transaction to defending it in court, our
            practice groups work together rather than in silos.
          </p>
        </Container>
      </section>

      {practiceCategories.map((category) => {
        const areas = practiceAreas.filter((area) => area.category === category);
        return (
          <Section key={category}>
            <SectionHeading title={category} />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {areas.map((area) => (
                <PracticeAreaCard key={area.slug} area={area} />
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}
