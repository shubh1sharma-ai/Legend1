import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PersonCard } from "@/components/PersonCard";
import { people, personGroups } from "@/lib/data/people";

export const metadata: Metadata = {
  title: "Our People",
  description:
    "Meet the partners, advisors, and associates of Indo Legal Services.",
};

export default function PeoplePage() {
  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            Our People
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            The team behind every matter
          </h1>
        </Container>
      </section>

      {personGroups.map((group) => {
        const groupPeople = people.filter((p) => p.group === group);
        if (!groupPeople.length) return null;
        return (
          <Section key={group}>
            <SectionHeading title={group} />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {groupPeople.map((person) => (
                <PersonCard key={person.slug} person={person} />
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}
