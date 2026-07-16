import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getPerson } from "@/lib/data/people";
import { site } from "@/lib/data/site";
import { buildPageMetadata } from "@/lib/seo/metadata";

// Admin-managed content — rendered per-request rather than pre-built, so
// profile edits show up immediately without a redeploy.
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

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default async function PersonPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const person = await getPerson(slug);
  if (!person) notFound();

  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
            {person.photoUrl ? (
              <Image
                src={person.photoUrl}
                alt={person.name}
                width={96}
                height={96}
                className="h-24 w-24 flex-shrink-0 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-full bg-white/10 font-serif text-3xl text-white">
                {initials(person.name)}
              </div>
            )}
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
                <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
                {person.group}
              </p>
              <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                {person.name}
              </h1>
              <p className="mt-2 text-lg text-white/70">{person.title}</p>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-[1.3fr_0.7fr] lg:gap-24">
          <div className="space-y-5 text-base leading-relaxed text-ink/70">
            {person.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="space-y-8">
            {person.credentials?.length ? (
              <div className="rounded-sm border border-line bg-white p-7">
                <h2 className="font-serif text-lg text-navy-950">
                  Credentials
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-ink/70">
                  {person.credentials.map((credential) => (
                    <li key={credential}>{credential}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="rounded-sm border border-line bg-white p-7">
              <h2 className="font-serif text-lg text-navy-950">Contact</h2>
              <p className="mt-4 text-sm text-ink/70">{site.address.city}, India</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 block text-sm font-semibold text-navy-950 hover:text-brass-500"
              >
                {site.email}
              </a>
              <Link
                href={localePath(lang, "/contact")}
                className="mt-2 block text-sm font-semibold text-navy-950 hover:text-brass-500"
              >
                Get in touch →
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
