import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MonogramTile } from "@/components/media/Placeholders";
import { PageHeader } from "@/components/layout/PageHeader";
import { TextAction } from "@/components/ui/Action";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SideNote, SideNoteLink, SideNoteList } from "@/components/ui/SideNote";
import { getPerson } from "@/lib/data/people";
import { getSite } from "@/lib/data/site";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localePath } from "@/lib/i18n/path";
import { shouldUnoptimizeImage } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo/metadata";

// Admin-managed content — rendered per-request so profile edits appear
// immediately without a redeploy.
export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const person = await getPerson(slug);
  if (!person) return {};
  return buildPageMetadata({
    lang: raw,
    path: `/people/${slug}`,
    title: person.name,
    description: `${person.name}, ${person.title} at Indo Legal Services.`,
    image: person.photoUrl,
  });
}

/**
 * Macrostructure: 02 · Long Document (content family).
 *
 * The portrait sits in the body column rather than in a hero band — a profile is
 * a document about a person, and the photograph is a figure inside it. That also
 * means the page reads correctly when there is no photograph at all, which is
 * the common case until headshots are uploaded.
 */
export default async function PersonPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;

  const [person, site, dict] = await Promise.all([
    getPerson(slug),
    getSite(),
    getDictionary(lang),
  ]);
  if (!person) notFound();

  return (
    <>
      <PageHeader
        size="compact"
        eyebrow={dict.people.groups[person.group] ?? person.group}
        title={person.name}
        meta={<span className="text-md text-ink-2">{person.title}</span>}
        aside={
          <TextAction href={localePath(lang, "/people")}>
            {dict.common.backTo.replace("{section}", dict.nav.people)}
          </TextAction>
        }
      />

      <Section>
        <Container>
          <div className="grid gap-2xl lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-4xl">
            <div>
              <figure className="mb-2xl max-w-[22rem]">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-paper-2">
                  {person.photoUrl ? (
                    <Image
                      src={person.photoUrl}
                      alt={person.name}
                      fill
                      priority
                      unoptimized={shouldUnoptimizeImage(person.photoUrl)}
                      sizes="(min-width: 640px) 22rem, 90vw"
                      className="object-cover"
                    />
                  ) : (
                    <MonogramTile
                      name={person.name}
                      seed={person.slug}
                      className="h-full w-full"
                    />
                  )}
                </div>
              </figure>

              <div className="prose-doc">
                {person.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <aside className="grid gap-xl self-start lg:sticky lg:top-[6rem]">
              {person.credentials?.length ? (
                <SideNote title={dict.people.credentials}>
                  <SideNoteList items={person.credentials} />
                </SideNote>
              ) : null}

              <SideNote title={dict.people.contact}>
                <p className="mb-md break-words">
                  {site.address.city}, {site.address.country}
                </p>
                <div className="grid min-w-0 justify-items-start gap-sm">
                  <SideNoteLink
                    href={`mailto:${person.email?.trim() || site.email}`}
                    icon="mail"
                  >
                    <span className="break-all">{person.email?.trim() || site.email}</span>
                  </SideNoteLink>
                  <SideNoteLink
                    href={`tel:${person.phoneHref?.trim() || site.phoneHref}`}
                    icon="phone"
                  >
                    <span className="tnum break-words">
                      {person.phone?.trim() || site.phone}
                    </span>
                  </SideNoteLink>
                </div>
              </SideNote>

              <div>
                <TextAction href={localePath(lang, "/contact")}>
                  {dict.common.getInTouch}
                </TextAction>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
