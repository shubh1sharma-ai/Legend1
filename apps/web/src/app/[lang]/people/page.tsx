import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PersonCard } from "@/components/PersonCard";
import { getPeople, personGroups } from "@/lib/data/people";

// This page is backed by the admin-managed database (see docs/PHASE_2_ADMIN.md)
// rather than static data, so edits in /admin show up without a rebuild.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our People",
  description:
    "Meet the partners, advisors, and associates of Indo Legal Services.",
};

export default async function PeoplePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const people = await getPeople();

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
                <PersonCard key={person.slug} person={person} lang={lang} />
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}
