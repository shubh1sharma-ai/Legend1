import { notFound } from "next/navigation";
import { ConsultationBand } from "@/components/attorna/ConsultationBand";
import { FeatureTile } from "@/components/attorna/FeatureTile";
import { HomeHero } from "@/components/attorna/HomeHero";
import { InsightGridCard } from "@/components/attorna/InsightGridCard";
import { MetricsShowcase } from "@/components/attorna/MetricsShowcase";
import { PracticeBento } from "@/components/attorna/PracticeBento";
import { TestimonialShowcase } from "@/components/attorna/TestimonialShowcase";
import { TrustStrip } from "@/components/attorna/TrustStrip";
import { SitePhotoBackdrop } from "@/components/media/SitePhoto";
import { PersonCard } from "@/components/PersonCard";
import { TextAction } from "@/components/ui/Action";
import { Container } from "@/components/ui/Container";
import { Rule } from "@/components/ui/Rule";
import { Section, SectionHead } from "@/components/ui/Section";
import { getClients, getSectorsServed } from "@/lib/data/clients";
import { getHomepage } from "@/lib/data/homepage";
import { getInsights } from "@/lib/data/insights";
import { getMetrics } from "@/lib/data/metrics";
import { getPeople } from "@/lib/data/people";
import { practiceAreas } from "@/lib/data/practice-areas";
import { getSite } from "@/lib/data/site";
import { getTestimonials } from "@/lib/data/testimonials";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizePracticeAreas } from "@/lib/i18n/localize-practice";
import { localePath } from "@/lib/i18n/path";
import { homeAboutPanelPhoto, howWeWorkSectionPhoto } from "@/lib/site-images";

export const revalidate = 60;

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;

  const [
    people,
    insights,
    homepage,
    metrics,
    site,
    testimonials,
    clients,
    sectors,
    dict,
  ] = await Promise.all([
    getPeople(),
    getInsights(),
    getHomepage(),
    getMetrics(),
    getSite(),
    getTestimonials(),
    getClients(),
    getSectorsServed(),
    getDictionary(lang),
  ]);

  const areas = localizePracticeAreas(practiceAreas, lang, dict);
  const featuredAreas = areas.slice(0, 6);
  const teamPreview = people.filter((p) => p.group === "Leadership").slice(0, 4);
  const latestInsights = insights.slice(0, 3);
  const testimonialPreview = testimonials.slice(0, 3);
  const yearsActive = new Date().getFullYear() - site.founded;

  const hero = {
    tagline: lang === "hi" ? dict.home.heroTagline : homepage.heroTagline,
    subheading: lang === "hi" ? dict.meta.defaultDescription : homepage.heroSubheading,
    primaryLabel: lang === "hi" ? dict.nav.practiceAreas : homepage.heroPrimaryCtaLabel,
    primaryHref: localePath(lang, homepage.heroPrimaryCtaHref || "/practice-areas"),
    secondaryLabel: lang === "hi" ? dict.common.getInTouch : homepage.heroSecondaryCtaLabel,
    secondaryHref: localePath(lang, homepage.heroSecondaryCtaHref || "/contact"),
    differentiators: lang === "hi" ? dict.home.fallbackDiff : homepage.differentiators,
  };

  const pillarLinks = [
    localePath(lang, "/about"),
    localePath(lang, "/contact"),
    localePath(lang, "/people"),
  ];

  return (
    <>
      <HomeHero
        site={site}
        eyebrow={dict.home.eyebrow}
        title={hero.tagline}
        subheading={hero.subheading}
        extra={dict.home.heroExtra}
        primaryLabel={hero.primaryLabel}
        primaryHref={hero.primaryHref}
        secondaryLabel={hero.secondaryLabel}
        secondaryHref={hero.secondaryHref}
        yearsActive={yearsActive}
      />

      <MetricsShowcase metrics={metrics} />

      <TrustStrip
        label={dict.home.trustedBy}
        clients={clients}
        sectors={sectors.length ? sectors : site.sectorsServed}
      />

      {hero.differentiators.length > 0 ? (
        <Section pad="loose" className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <SitePhotoBackdrop photo={howWeWorkSectionPhoto} scrimClassName="bg-paper/90" />
          </div>
          <Container className="relative">
            <SectionHead
              align="center"
              eyebrow={dict.home.processEyebrow}
              title={dict.home.processTitle}
              lede={dict.home.howWeWorkDescription}
              className="mb-2xl"
            />
            <div className="grid gap-lg md:grid-cols-3">
              {hero.differentiators.slice(0, 3).map((item, index) => (
                <FeatureTile
                  key={item.title}
                  title={item.title}
                  body={item.body}
                  learnMore={dict.common.learnMore}
                  href={pillarLinks[index % pillarLinks.length]}
                  index={index}
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section tone="paper-2" pad="loose">
        <Container>
          <SectionHead
            align="center"
            eyebrow={dict.home.practiceEyebrow}
            title={dict.home.practiceTitle}
            lede={dict.home.practiceDescription}
            action={
              <TextAction href={localePath(lang, "/practice-areas")} className="mx-auto md:mx-0">
                {dict.common.browsePracticeAreas}
              </TextAction>
            }
            className="mb-2xl"
          />
          <PracticeBento areas={featuredAreas} lang={lang} learnMore={dict.common.learnMore} />
        </Container>
      </Section>

      <Section pad="loose">
        <Container>
          <div className="grid items-center gap-2xl lg:grid-cols-2 lg:gap-4xl">
            <div
              className="relative order-2 lg:order-1"
              data-reveal
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <div className="rounded-card border border-rule bg-paper-2 p-2xl md:p-3xl">
                <p className="font-outlier text-xs uppercase tracking-[0.16em] text-accent-deep">
                  {dict.home.aboutEyebrow}
                </p>
                <h2 className="mt-md text-balance text-2xl leading-tight opsz-display-s md:text-3xl">
                  {dict.home.aboutTitle}
                </h2>
                <p className="mt-lg text-pretty leading-relaxed text-ink-2">
                  {dict.home.aboutP1.replace("{founded}", String(site.founded))}
                </p>
                <p className="mt-md text-pretty leading-relaxed text-ink-2">{dict.home.aboutP2}</p>
                <TextAction href={localePath(lang, "/about")} className="mt-xl inline-flex">
                  {dict.common.moreAboutFirm.replace(/\s*→\s*$/, "")}
                </TextAction>
              </div>
            </div>
            <div
              className="order-1 lg:order-2"
              data-reveal
              style={{ "--i": 1 } as React.CSSProperties}
            >
              <div className="on-dark-surface relative overflow-hidden rounded-card bg-ground p-xl text-on-ground md:p-2xl">
                <SitePhotoBackdrop photo={homeAboutPanelPhoto} scrimClassName="bg-ground/90" />
                <div className="relative">
                <p className="font-display text-xl leading-snug !text-on-ground opsz-display-s md:text-2xl">
                  {lang === "hi" ? dict.meta.defaultDescription : site.positioning}
                </p>
                <div className="mt-xl">
                  <Rule tone="inverse" />
                </div>
                <ul className="mt-lg space-y-md text-sm text-on-ground-2">
                  <li className="flex gap-sm">
                    <span className="text-accent-lift" aria-hidden="true">—</span>
                    Supreme Court, High Courts, NCLT/NCLAT, DRT, CCI
                  </li>
                  <li className="flex gap-sm">
                    <span className="text-accent-lift" aria-hidden="true">—</span>
                    Partner-led matters with structured client updates
                  </li>
                  <li className="flex gap-sm">
                    <span className="text-accent-lift" aria-hidden="true">—</span>
                    {site.address.city} · Pan-India instructions
                  </li>
                </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {teamPreview.length > 0 ? (
        <Section tone="paper-2" pad="loose">
          <Container>
            <SectionHead
              align="center"
              eyebrow={dict.home.peopleEyebrow}
              title={dict.home.peopleTitle}
              action={
                <TextAction href={localePath(lang, "/people")} className="mx-auto md:mx-0">
                  {dict.common.viewAllPeople.replace(/\s*→\s*$/, "")}
                </TextAction>
              }
              className="mb-2xl"
            />
            <div className="grid gap-xl sm:grid-cols-2 lg:grid-cols-4">
              {teamPreview.map((person, index) => (
                <PersonCard
                  key={person.slug}
                  person={person}
                  lang={lang}
                  index={index}
                  viewProfile={dict.common.viewProfile}
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {testimonialPreview.length > 0 ? (
        <Section pad="loose">
          <Container>
            <SectionHead
              align="center"
              eyebrow={dict.testimonials.eyebrow}
              title={dict.testimonials.headline}
              lede={dict.testimonials.lead}
              className="mb-2xl"
            />
            <TestimonialShowcase items={testimonialPreview} />
          </Container>
        </Section>
      ) : null}

      <ConsultationBand
        lang={lang}
        site={site}
        title={dict.home.ctaTitle}
        body={dict.home.ctaBody}
        ctaLabel={dict.common.getInTouch}
      />

      {latestInsights.length > 0 ? (
        <Section pad="loose">
          <Container>
            <SectionHead
              align="center"
              eyebrow={dict.home.insightsEyebrow}
              title={dict.home.insightsTitle}
              action={
                <TextAction href={localePath(lang, "/insights")} className="mx-auto md:mx-0">
                  {dict.common.viewAllInsights.replace(/\s*→\s*$/, "")}
                </TextAction>
              }
              className="mb-2xl"
            />
            <div className="grid gap-lg md:grid-cols-3">
              {latestInsights.map((insight, index) => (
                <InsightGridCard
                  key={insight.slug}
                  insight={insight}
                  lang={lang}
                  readMore={dict.common.readMore}
                  index={index}
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
