import { notFound } from "next/navigation";
import { HeroMark } from "@/components/brand/HeroMark";
import { InsightCard } from "@/components/InsightCard";
import { PersonCard } from "@/components/PersonCard";
import { PracticeAreaCard } from "@/components/PracticeAreaCard";
import { StatStrip } from "@/components/StatStrip";
import { Action, TextAction } from "@/components/ui/Action";
import { Container } from "@/components/ui/Container";
import { Rule } from "@/components/ui/Rule";
import { Section, SectionHead } from "@/components/ui/Section";
import { getHomepage } from "@/lib/data/homepage";
import { getInsights } from "@/lib/data/insights";
import { getMetrics } from "@/lib/data/metrics";
import { getPeople } from "@/lib/data/people";
import { practiceAreas } from "@/lib/data/practice-areas";
import { getSite } from "@/lib/data/site";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { categoryLabel, localizePracticeAreas } from "@/lib/i18n/localize-practice";
import { localePath } from "@/lib/i18n/path";

export const revalidate = 60;

/**
 * Macrostructure: 10 · Specimen (marketing family).
 *
 * Asymmetric spans, hairline dividers between sections, typographic CTAs
 * outnumbering filled ones, and display type doing the hierarchy work.
 *
 * Eyebrow budget for this page: 2 (hero, and the dark "how we work" fold). The
 * previous build put one on all seven sections, which flattened them into a
 * template — see design.md § Macrostructure families.
 */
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
  const leadership = people.filter((person) => person.group === "Leadership").slice(0, 3);
  const latestInsights = insights.slice(0, 3);

  // /en reads CMS homepage copy; /hi falls back to the dictionary until the CMS
  // carries bilingual fields.
  const hero = {
    tagline: lang === "hi" ? dict.home.heroTagline : homepage.heroTagline,
    subheading: lang === "hi" ? dict.meta.defaultDescription : homepage.heroSubheading,
    primaryLabel: lang === "hi" ? dict.nav.practiceAreas : homepage.heroPrimaryCtaLabel,
    primaryHref: localePath(lang, homepage.heroPrimaryCtaHref || "/practice-areas"),
    secondaryLabel: lang === "hi" ? dict.common.getInTouch : homepage.heroSecondaryCtaLabel,
    secondaryHref: localePath(lang, homepage.heroSecondaryCtaHref || "/contact"),
    differentiators: lang === "hi" ? dict.home.fallbackDiff : homepage.differentiators,
  };

  // Hero copy is CMS-editable, so the size bracket is enforced here rather than
  // trusted to whoever types it — design.md § Hero headline sizing.
  const headlineSize =
    hero.tagline.length <= 50
      ? "text-display"
      : hero.tagline.length <= 90
        ? "text-display-s"
        : "text-3xl";

  return (
    <>
      {/* ── Hero — Specimen, left-biased, 7/5 ─────────────────────────── */}
      <section data-mark-surface className="relative overflow-hidden bg-paper snap-section">
        <Container className="grid items-center gap-2xl pt-2xl pb-3xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-4xl lg:pt-3xl">
          <div>
            <p className="font-outlier text-xs uppercase tracking-[0.16em] text-accent-deep">
              {dict.home.eyebrow}
            </p>

            <h1
              className={`mt-lg text-balance leading-[0.98] opsz-display ${headlineSize}`}
            >
              {hero.tagline}
            </h1>

            <div className="mt-xl max-w-[8rem]">
              <Rule tone="accent" weight="thick" animate />
            </div>

            <p className="mt-xl max-w-[52ch] text-pretty text-md leading-relaxed text-ink-2">
              {hero.subheading} {dict.home.heroExtra}
            </p>

            <div className="mt-2xl flex flex-wrap items-center gap-x-xl gap-y-md">
              <Action href={hero.primaryHref}>{hero.primaryLabel}</Action>
              <TextAction href={hero.secondaryHref}>{hero.secondaryLabel}</TextAction>
            </div>
          </div>

          {/* Decorative. Hidden below the layout breakpoint — a 3D stack on a
              375px screen is noise competing with the headline. */}
          <div className="hidden lg:block">
            <HeroMark className="mx-auto w-full max-w-[26rem]" />
          </div>
        </Container>

        {/* Renders only if the CMS has metrics. Nothing is invented here. */}
        <StatStrip metrics={metrics} />
      </section>

      {/* ── Practice index ────────────────────────────────────────────── */}
      <Section pad="loose" className="snap-section">
        <Container>
          <SectionHead
            title={dict.home.practiceTitle}
            lede={dict.home.practiceDescription}
            action={
              <TextAction href={localePath(lang, "/practice-areas")}>
                {dict.common.browsePracticeAreas}
              </TextAction>
            }
          />

          <div className="mt-2xl grid gap-x-4xl lg:grid-cols-2">
            {featuredAreas.map((area, position) => (
              <PracticeAreaCard
                key={area.slug}
                area={area}
                lang={lang}
                ordinal={position + 1}
                index={position % 2}
                categoryLabel={categoryLabel(area.category, dict)}
                learnMore={dict.common.learnMore}
              />
            ))}
          </div>
          <Rule />
        </Container>
      </Section>

      {/* ── How we work — the one dark fold ───────────────────────────── */}
      <Section tone="ground" pad="loose" className="snap-section">
        <Container>
          <SectionHead
            invert
            eyebrow={dict.home.howWeWorkEyebrow}
            title={dict.home.howWeWorkTitle}
            lede={dict.home.howWeWorkDescription}
          />

          <div className="mt-3xl grid gap-xl md:grid-cols-3 md:gap-2xl">
            {hero.differentiators.map((item, position) => (
              <div
                key={item.title}
                data-reveal
                style={{ "--i": position } as React.CSSProperties}
              >
                <Rule tone="inverse" />
                <p className="tnum mt-md font-outlier text-xs text-accent-lift">
                  {String(position + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-sm text-balance text-lg leading-snug !text-on-ground opsz-display-s">
                  {item.title}
                </h3>
                <p className="mt-md text-pretty text-sm leading-relaxed text-on-ground-2">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── About — asymmetric prose ──────────────────────────────────── */}
      <Section className="snap-section">
        <Container>
          <div className="grid gap-xl lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-4xl">
            <h2 className="text-balance text-2xl leading-tight opsz-display-s md:text-3xl">
              {dict.home.aboutTitle}
            </h2>
            <div className="max-w-[62ch] space-y-lg text-pretty leading-relaxed text-ink-2">
              <p className="text-md">
                {lang === "hi" ? dict.meta.defaultDescription : site.positioning}
              </p>
              <p>{dict.home.aboutP1.replace("{founded}", String(site.founded))}</p>
              <p>{dict.home.aboutP2}</p>
              <TextAction href={localePath(lang, "/about")}>
                {dict.common.moreAboutFirm.replace(/\s*→\s*$/, "")}
              </TextAction>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── People ────────────────────────────────────────────────────── */}
      {leadership.length > 0 ? (
        <Section tone="paper-2" pad="loose" className="snap-section">
          <Container>
            <SectionHead
              title={dict.home.peopleTitle}
              action={
                <TextAction href={localePath(lang, "/people")}>
                  {dict.common.viewAllPeople.replace(/\s*→\s*$/, "")}
                </TextAction>
              }
            />
            <div className="mt-2xl grid gap-xl sm:grid-cols-2 lg:grid-cols-3 lg:gap-2xl">
              {leadership.map((person, position) => (
                <PersonCard
                  key={person.slug}
                  person={person}
                  lang={lang}
                  index={position}
                  viewProfile={dict.common.viewProfile}
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* ── Insights ──────────────────────────────────────────────────── */}
      {latestInsights.length > 0 ? (
        <Section className="snap-section">
          <Container>
            <SectionHead
              title={dict.home.insightsTitle}
              action={
                <TextAction href={localePath(lang, "/insights")}>
                  {dict.common.viewAllInsights.replace(/\s*→\s*$/, "")}
                </TextAction>
              }
            />
            <div className="mt-2xl">
              {latestInsights.map((insight, position) => (
                <InsightCard
                  key={insight.slug}
                  insight={insight}
                  lang={lang}
                  index={position}
                  readMore={dict.common.readMore}
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* ── Closing statement ─────────────────────────────────────────── */}
      <Section tone="ground" pad="loose" className="snap-section">
        <Container>
          <div className="grid gap-xl lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-4xl">
            <div>
              <h2 className="max-w-[18ch] text-balance leading-[1.05] !text-on-ground opsz-display text-display-s">
                {dict.home.ctaTitle}
              </h2>
              <p className="mt-lg max-w-[48ch] text-pretty text-md leading-relaxed text-on-ground-2">
                {dict.home.ctaBody}
              </p>
            </div>
            <Action variant="inverse" href={localePath(lang, "/contact")}>
              {dict.common.contactUs}
            </Action>
          </div>
        </Container>
      </Section>
    </>
  );
}
