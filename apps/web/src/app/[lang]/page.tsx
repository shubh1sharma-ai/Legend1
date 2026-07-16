import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PracticeAreaCard } from "@/components/PracticeAreaCard";
import { PersonCard } from "@/components/PersonCard";
import { InsightCard } from "@/components/InsightCard";
import { practiceAreas } from "@/lib/data/practice-areas";
import { getPeople } from "@/lib/data/people";
import { getInsights } from "@/lib/data/insights";
import { getHomepage } from "@/lib/data/homepage";
import { getMetrics } from "@/lib/data/metrics";
import { getSite } from "@/lib/data/site";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  categoryLabel,
  localizePracticeAreas,
} from "@/lib/i18n/localize-practice";
import { localePath } from "@/lib/i18n/path";

export const revalidate = 60;

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;

  const [people, insights, homepage, metrics, site, dict] = await Promise.all([
    getPeople(),
    getInsights(),
    getHomepage(),
    getMetrics(),
    getSite(),
    getDictionary(lang),
  ]);

  const areas = localizePracticeAreas(practiceAreas, lang, dict);
  const featuredAreas = areas.slice(0, 6);
  const leadership = people.filter((p) => p.group === "Leadership").slice(0, 3);
  const latestInsights = insights.slice(0, 3);

  // /en uses CMS homepage copy; /hi uses dictionary until bilingual CMS fields exist.
  const hero = {
    tagline: lang === "hi" ? dict.home.heroTagline : homepage.heroTagline,
    subheading: lang === "hi" ? dict.meta.defaultDescription : homepage.heroSubheading,
    primaryLabel: lang === "hi" ? dict.nav.practiceAreas : homepage.heroPrimaryCtaLabel,
    primaryHref: localePath(lang, homepage.heroPrimaryCtaHref || "/practice-areas"),
    secondaryLabel: lang === "hi" ? dict.common.getInTouch : homepage.heroSecondaryCtaLabel,
    secondaryHref: localePath(lang, homepage.heroSecondaryCtaHref || "/contact"),
    differentiators:
      lang === "hi" ? dict.home.fallbackDiff : homepage.differentiators,
  };

  const heroStats =
    metrics.length > 0
      ? metrics
      : [
          {
            value: `${new Date().getFullYear() - site.founded}+`,
            label: lang === "hi" ? "वर्षों का अनुभव" : "Years of Practice",
          },
          {
            value: `${practiceAreas.length}`,
            label: lang === "hi" ? "प्रैक्टिस क्षेत्र" : "Practice Areas",
          },
          {
            value: "1",
            label: lang === "hi" ? "कार्यालय, अखिल भारतीय पहुँच" : "Office, Pan-India Reach",
          },
          {
            value: "5",
            label: lang === "hi" ? "न्यायालय और अधिकरण" : "Courts & Tribunals",
          },
        ];

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
          aria-hidden="true"
        />
        <Container className="relative py-24 md:py-32">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            {dict.home.eyebrow}
          </p>
          <h1 className="mt-6 max-w-3xl text-balance font-serif text-4xl leading-[1.1] md:text-6xl">
            {hero.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            {hero.subheading} {dict.home.heroExtra}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={hero.primaryHref}
              className="rounded-sm bg-brass-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brass-400"
            >
              {hero.primaryLabel}
            </Link>
            <Link
              href={hero.secondaryHref}
              className="rounded-sm border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              {hero.secondaryLabel}
            </Link>
          </div>
        </Container>

        <div className="relative border-t border-white/10">
          <Container className="grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-3xl text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </Container>
        </div>
      </section>

      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={dict.home.practiceEyebrow}
            title={dict.home.practiceTitle}
            description={dict.home.practiceDescription}
          />
          <Link
            href={localePath(lang, "/practice-areas")}
            className="whitespace-nowrap text-sm font-semibold text-navy-950 hover:text-brass-500"
          >
            {dict.common.viewAllPracticeAreas}
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredAreas.map((area) => (
            <PracticeAreaCard
              key={area.slug}
              area={area}
              lang={lang}
              categoryLabel={categoryLabel(area.category, dict)}
              learnMore={lang === "hi" ? "और जानें" : "Learn more"}
            />
          ))}
        </div>
      </Section>

      <Section className="bg-navy-950 text-white">
        <SectionHeading
          invert
          eyebrow={dict.home.howWeWorkEyebrow}
          title={dict.home.howWeWorkTitle}
          description={dict.home.howWeWorkDescription}
        />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {hero.differentiators.map((item) => (
            <div key={item.title} className="border-t border-white/15 pt-6">
              <h3 className="font-serif text-lg text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow={dict.home.aboutEyebrow}
            title={dict.home.aboutTitle}
            description={lang === "hi" ? dict.meta.defaultDescription : site.positioning}
          />
          <div className="space-y-5 text-base leading-relaxed text-ink/70">
            <p>{dict.home.aboutP1.replace("{founded}", String(site.founded))}</p>
            <p>{dict.home.aboutP2}</p>
            <Link
              href={localePath(lang, "/about")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-brass-500"
            >
              {dict.common.moreAboutFirm}
            </Link>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={dict.home.peopleEyebrow}
            title={dict.home.peopleTitle}
          />
          <Link
            href={localePath(lang, "/people")}
            className="whitespace-nowrap text-sm font-semibold text-navy-950 hover:text-brass-500"
          >
            {dict.common.viewAllPeople}
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((person) => (
            <PersonCard
              key={person.slug}
              person={person}
              lang={lang}
              viewProfile={lang === "hi" ? "प्रोफ़ाइल देखें →" : "View profile →"}
            />
          ))}
        </div>
      </Section>

      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={dict.home.insightsEyebrow}
            title={dict.home.insightsTitle}
          />
          <Link
            href={localePath(lang, "/insights")}
            className="whitespace-nowrap text-sm font-semibold text-navy-950 hover:text-brass-500"
          >
            {dict.common.viewAllInsights}
          </Link>
        </div>
        <div className="mt-10">
          {latestInsights.map((insight) => (
            <InsightCard
              key={insight.slug}
              insight={insight}
              lang={lang}
              readMore={lang === "hi" ? "और पढ़ें →" : "Read more →"}
            />
          ))}
        </div>
      </Section>

      <Section className="bg-navy-950 text-white">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="max-w-xl text-balance font-serif text-3xl leading-tight md:text-4xl">
              {dict.home.ctaTitle}
            </h2>
            <p className="mt-4 max-w-lg text-white/65">{dict.home.ctaBody}</p>
          </div>
          <Link
            href={localePath(lang, "/contact")}
            className="whitespace-nowrap rounded-sm bg-brass-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brass-400"
          >
            {dict.common.contactUs}
          </Link>
        </div>
      </Section>
    </>
  );
}
