import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { PersonCard } from "@/components/PersonCard";
import { Container } from "@/components/ui/Container";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { getPeople, personGroups } from "@/lib/data/people";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";

// Backed by the admin-managed database (docs/PHASE_2_ADMIN.md) rather than
// static data, so edits in /admin show up without a rebuild.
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
    path: "/people",
    title: dict.people.title,
    description: dict.people.metaDescription,
  });
}

/**
 * Macrostructure: 13 · Index-First (browse family).
 *
 * Grouped index rather than one long grid — Leadership, Advisory Board, Team —
 * with the group name as a ruled heading. Portraits are the exception to this
 * family's no-image rule: a firm's people page without faces is a directory,
 * not an introduction.
 */
export default async function PeoplePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const [people, dict] = await Promise.all([getPeople(), getDictionary(lang)]);

  const populated = personGroups
    .map((group) => ({ group, members: people.filter((p) => p.group === group) }))
    .filter((entry) => entry.members.length > 0);

  return (
    <>
      <PageHeader
        eyebrow={dict.people.eyebrow}
        title={dict.people.headline}
        lede={dict.people.lead}
      />

      {populated.length === 0 ? (
        <Section>
          <Container>
            <p className="max-w-[52ch] text-md text-ink-3">{dict.people.empty}</p>
          </Container>
        </Section>
      ) : (
        populated.map(({ group, members }, groupIndex) => (
          <Section
            key={group}
            pad={groupIndex === 0 ? "default" : "tight"}
            tone={groupIndex % 2 === 1 ? "paper-2" : "paper"}
          >
            <Container>
              <div className="flex items-baseline justify-between gap-md">
                <h2 className="text-xl leading-tight opsz-display-s md:text-2xl">
                  {dict.people.groups[group] ?? group}
                </h2>
                <span className="tnum font-outlier text-xs text-ink-3">
                  {String(members.length).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-md">
                <Rule tone="strong" />
              </div>

              <div className="mt-xl grid gap-xl sm:grid-cols-2 lg:grid-cols-3 lg:gap-2xl">
                {members.map((person, position) => (
                  <PersonCard
                    key={person.slug}
                    person={person}
                    lang={lang}
                    index={position % 3}
                    viewProfile={dict.common.viewProfile}
                  />
                ))}
              </div>
            </Container>
          </Section>
        ))
      )}
    </>
  );
}
