import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { practiceAreas } from "@/lib/data/practice-areas";
import { getSite } from "@/lib/data/site";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localePath } from "@/lib/i18n/path";
import { buildPageMetadata } from "@/lib/seo/metadata";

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
    path: "/about",
    title: dict.about.title,
    description: dict.about.metaDescription,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const [dict, site] = await Promise.all([getDictionary(lang), getSite()]);
  const yearsActive = new Date().getFullYear() - site.founded;
  const forums = Array.from(
    new Set(practiceAreas.flatMap((area) => area.forums ?? []))
  ).sort();

  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            {dict.about.eyebrow}
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            {dict.about.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            {dict.about.lead}
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <SectionHeading eyebrow={dict.about.storyTitle} title={dict.about.storyTitle} />
          <div className="space-y-5 text-base leading-relaxed text-ink/70">
            <p>
              {dict.about.storyP1
                .replace("{founded}", String(site.founded))
                .replace("{years}", String(yearsActive))}
            </p>
            <p>{dict.about.storyP2}</p>
          </div>
        </div>
      </Section>

      <Section className="bg-navy-950 text-white">
        <SectionHeading
          invert
          eyebrow={dict.about.valuesEyebrow}
          title={dict.about.valuesTitle}
        />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {dict.about.values.map((value) => (
            <div key={value.title} className="border-t border-white/15 pt-6">
              <h3 className="font-serif text-lg text-white">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow={lang === "hi" ? "जहाँ हम उपस्थित होते हैं" : "Where We Appear"}
          title={
            lang === "hi"
              ? "न्यायालय, अधिकरण और नियामक फोरम"
              : "Courts, tribunals, and regulatory forums"
          }
          description={
            lang === "hi"
              ? "हमारी मुकदमेबाजी और सलाहकार टीमें नियमित रूप से इन फोरम में उपस्थित होती हैं।"
              : "Our litigation and advisory teams regularly appear before the following forums."
          }
        />
        <div className="mt-10 flex flex-wrap gap-3">
          {forums.map((forum) => (
            <span
              key={forum}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink/75"
            >
              {forum}
            </span>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow={dict.about.exploreTitle} title={dict.about.exploreTitle} />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {dict.about.explore.map((item) => (
            <Link
              key={item.href}
              href={localePath(lang, item.href)}
              className="group rounded-sm border border-line bg-paper p-6 transition-colors hover:border-navy-950"
            >
              <h3 className="font-serif text-lg text-navy-950">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{item.body}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-navy-950 opacity-0 transition-opacity group-hover:opacity-100">
                {lang === "hi" ? "देखें →" : "View →"}
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
