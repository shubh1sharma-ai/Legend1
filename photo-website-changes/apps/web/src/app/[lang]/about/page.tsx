import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Rule } from "@/components/ui/Rule";
import { Section, SectionHead } from "@/components/ui/Section";
import { practiceAreas } from "@/lib/data/practice-areas";
import { getSite } from "@/lib/data/site";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localePath } from "@/lib/i18n/path";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { pageHeaderPhotos } from "@/lib/site-images";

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

/**
 * Macrostructure: 10 · Specimen (marketing family).
 *
 * The forum list is derived from the practice-area data rather than hand-written,
 * so it cannot drift from what the firm actually claims to practise. It is set as
 * a ruled index, not as pill chips — chips read as tags on a blog.
 */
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
      <PageHeader
        eyebrow={dict.about.eyebrow}
        title={dict.about.headline}
        lede={dict.about.lead}
        backgroundPhoto={pageHeaderPhotos.about}
      />

      {/* ── Story — asymmetric prose ─────────────────────────────────── */}
      <Section>
        <Container>
          <div className="grid gap-xl lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-4xl">
            <h2 className="text-balance text-2xl leading-tight opsz-display-s md:text-3xl">
              {dict.about.storyTitle}
            </h2>
            <div className="prose-doc">
              <p>
                {dict.about.storyP1
                  .replace("{founded}", String(site.founded))
                  .replace("{years}", String(yearsActive))}
              </p>
              <p>{dict.about.storyP2}</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── Values — the one dark fold ───────────────────────────────── */}
      <Section tone="ground" pad="loose">
        <Container>
          <SectionHead
            invert
            eyebrow={dict.about.valuesEyebrow}
            title={dict.about.valuesTitle}
          />
          <div className="mt-3xl grid gap-xl md:grid-cols-3 md:gap-2xl">
            {dict.about.values.map((value, position) => (
              <div
                key={value.title}
                data-reveal
                style={{ "--i": position } as React.CSSProperties}
              >
                <Rule tone="inverse" />
                <p className="tnum mt-md font-outlier text-xs text-accent-lift">
                  {String(position + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-sm text-balance text-lg leading-snug !text-on-ground opsz-display-s">
                  {value.title}
                </h3>
                <p className="mt-md text-pretty text-sm leading-relaxed text-on-ground-2">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── Forums — derived, ruled index ────────────────────────────── */}
      {forums.length > 0 ? (
        <Section>
          <Container>
            <SectionHead
              title={
                lang === "hi"
                  ? "न्यायालय, अधिकरण और नियामक फोरम"
                  : "Courts, tribunals, and regulatory forums"
              }
              lede={
                lang === "hi"
                  ? "हमारी मुकदमेबाजी और सलाहकार टीमें नियमित रूप से इन फोरम में उपस्थित होती हैं।"
                  : "Our litigation and advisory teams appear regularly before the following forums."
              }
            />
            <ul className="mt-2xl grid gap-x-4xl md:grid-cols-2">
              {forums.map((forum, position) => (
                <li
                  key={forum}
                  data-reveal
                  style={{ "--i": position % 2 } as React.CSSProperties}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-md border-t border-rule py-md"
                >
                  <span className="tnum font-outlier text-xs text-ink-3">
                    {String(position + 1).padStart(2, "0")}
                  </span>
                  <span className="text-pretty">{forum}</span>
                </li>
              ))}
            </ul>
            <Rule />
          </Container>
        </Section>
      ) : null}

      {/* ── Explore ──────────────────────────────────────────────────── */}
      <Section tone="paper-2" pad="tight">
        <Container>
          <h2 className="text-xl leading-tight opsz-display-s md:text-2xl">
            {dict.about.exploreTitle}
          </h2>
          <div className="mt-xl grid gap-x-2xl sm:grid-cols-3">
            {dict.about.explore.map((item, position) => (
              <Link
                key={item.href}
                href={localePath(lang, item.href)}
                data-reveal
                style={{ "--i": position } as React.CSSProperties}
                className="group block border-t border-rule py-lg transition-colors duration-[220ms] ease-out hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <h3 className="flex items-baseline gap-xs text-lg leading-snug opsz-display-s transition-colors duration-[120ms] ease-out group-hover:text-accent-deep">
                  {item.label}
                  <Icon
                    name="arrow-right"
                    size={15}
                    className="transition-transform duration-[120ms] ease-out group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0"
                  />
                </h3>
                <p className="mt-sm text-pretty text-sm leading-relaxed text-ink-2">
                  {item.body}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
