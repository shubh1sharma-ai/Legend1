import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Rule } from "@/components/ui/Rule";
import type { PracticeArea } from "@/lib/data/practice-areas";
import type { Site } from "@/lib/data/site";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { Logo } from "./Logo";

type NavItem = { label: string; href: string };

/**
 * Ft4 · Dense colophon, serif variant.
 *
 * This replaces a four-column link grid (Ft3) — the single most recognisable
 * AI-footer fingerprint, and what the previous build shipped. A law firm's footer
 * is genuinely a colophon: where the office is, when it is open, who to call,
 * what it practises, and the bar-council notice it is obliged to carry. Setting
 * that as running text says "printed by a firm"; setting it as Product / Company
 * / Resources / Legal says "generated from a template".
 *
 * The practice index runs inline, comma-separated, rather than as a column —
 * twelve practice groups in a stacked list would dominate the page.
 */
export function Footer({
  lang,
  site,
  wordmark,
  areas,
  footerNav,
  legalNav,
  labels,
}: {
  lang: Locale;
  site: Site;
  wordmark: string;
  areas: PracticeArea[];
  footerNav: NavItem[];
  legalNav: NavItem[];
  labels: {
    practiceAreas: string;
    office: string;
    officeHours: string;
    firm: string;
    viewAllPracticeAreas: string;
    copyright: string;
    disclaimerBlurb: string;
    readDisclaimer: string;
    colophonLead: string;
  };
}) {
  const year = new Date().getFullYear();

  const candidates: Array<{ name: IconName; href?: string }> = [
    { name: "linkedin", href: site.social.linkedin },
    { name: "instagram", href: site.social.instagram },
    { name: "facebook", href: site.social.facebook },
  ];
  const socials = candidates.filter(
    (entry): entry is { name: IconName; href: string } => Boolean(entry.href)
  );

  return (
    <footer className="bg-ground text-on-ground-2">
      <Container className="pt-3xl pb-2xl">
        {/* ── Colophon head ────────────────────────────────────────────── */}
        <div className="flex flex-col gap-lg md:flex-row md:items-start md:justify-between">
          <Logo inverted lang={lang} wordmark={wordmark} />
          <p className="max-w-[38ch] text-pretty font-display text-lg leading-snug text-on-ground opsz-display-s">
            {labels.colophonLead}
          </p>
        </div>

        <div className="mt-2xl">
          <Rule tone="inverse" />
        </div>

        {/* ── The colophon proper ──────────────────────────────────────── */}
        <div className="mt-xl grid gap-xl md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="space-y-lg">
            <ColophonEntry icon="pin" term={labels.office}>
              <address className="not-italic leading-relaxed">
                {site.address.line1}
                {site.address.line2 ? <>, {site.address.line2}</> : null}, {site.address.city}{" "}
                <span className="tnum">{site.address.postalCode}</span>, {site.address.country}
              </address>
            </ColophonEntry>

            {site.hours.length > 0 ? (
              <ColophonEntry icon="clock" term={labels.officeHours}>
                <p className="leading-relaxed">
                  {site.hours.map((hour, index) => (
                    <span key={hour.days}>
                      {index > 0 ? <span className="text-on-ground-rule"> · </span> : null}
                      {hour.days}, <span className="tnum">{hour.time}</span>
                    </span>
                  ))}
                </p>
              </ColophonEntry>
            ) : null}

            <div className="flex flex-wrap items-center gap-x-lg gap-y-sm">
              <FooterLink href={`tel:${site.phoneHref}`} icon="phone">
                <span className="tnum">{site.phone}</span>
              </FooterLink>
              <FooterLink href={`mailto:${site.email}`} icon="mail">
                {site.email}
              </FooterLink>
            </div>

            {socials.length > 0 ? (
              <div className="flex items-center gap-sm pt-2xs">
                {socials.map(({ name, href }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={name[0].toUpperCase() + name.slice(1)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-card border border-on-ground-rule text-on-ground-2 transition-colors duration-[120ms] ease-out hover:border-accent-lift hover:text-accent-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:h-9 sm:w-9"
                  >
                    <Icon name={name} size={17} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Inline practice index — running text, not a column of links. */}
          <div>
            <ColophonTerm>{labels.practiceAreas}</ColophonTerm>
            <p className="mt-sm text-sm leading-[1.9]">
              {areas.map((area, index) => (
                <span key={area.slug}>
                  {index > 0 ? <span className="text-on-ground-rule">, </span> : null}
                  <Link
                    href={localePath(lang, `/practice-areas/${area.slug}`)}
                    className="underline decoration-on-ground-rule decoration-1 underline-offset-[0.25em] transition-colors duration-[120ms] ease-out hover:text-accent-lift hover:decoration-accent-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    {area.name}
                  </Link>
                </span>
              ))}
              <span className="text-on-ground-rule">. </span>
              <Link
                href={localePath(lang, "/practice-areas")}
                className="whitespace-nowrap font-medium text-accent-lift underline decoration-1 underline-offset-[0.25em] hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                {labels.viewAllPracticeAreas}
              </Link>
            </p>

            <div className="mt-xl">
              <ColophonTerm>{labels.firm}</ColophonTerm>
              <p className="mt-sm text-sm leading-[1.9]">
                {footerNav.map((item, index) => (
                  <span key={item.href}>
                    {index > 0 ? <span className="text-on-ground-rule">, </span> : null}
                    <Link
                      href={item.href}
                      className="underline decoration-on-ground-rule decoration-1 underline-offset-[0.25em] transition-colors duration-[120ms] ease-out hover:text-accent-lift hover:decoration-accent-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      {item.label}
                    </Link>
                  </span>
                ))}
                <span className="text-on-ground-rule">.</span>
              </p>
            </div>
          </div>
        </div>
      </Container>

      {/* ── Statutory notice + copyright ───────────────────────────────── */}
      <div className="border-t border-on-ground-rule">
        <Container className="flex flex-col gap-md py-lg text-xs leading-relaxed text-on-ground-2/85 lg:flex-row lg:items-baseline lg:justify-between">
          <p className="max-w-[62ch]">
            {labels.disclaimerBlurb}{" "}
            <Link
              href={localePath(lang, "/disclaimer")}
              className="underline decoration-1 underline-offset-[0.25em] hover:text-accent-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {labels.readDisclaimer}
            </Link>
            .
          </p>
          <div className="flex flex-wrap items-center gap-x-md gap-y-2xs">
            {legalNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap transition-colors duration-[120ms] ease-out hover:text-accent-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                {item.label}
              </Link>
            ))}
            <span className="tnum whitespace-nowrap text-on-ground-2/60">
              {labels.copyright.replace("{year}", String(year))}
            </span>
          </div>
        </Container>
      </div>
    </footer>
  );
}

function ColophonTerm({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-outlier text-xs uppercase tracking-[0.14em] text-accent-lift">
      {children}
    </p>
  );
}

function ColophonEntry({
  icon,
  term,
  children,
}: {
  icon: IconName;
  term: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-sm gap-y-2xs">
      <span className="pt-[3px] text-accent-lift">
        <Icon name={icon} size={16} />
      </span>
      <div>
        <ColophonTerm>{term}</ColophonTerm>
        <div className="mt-2xs text-sm">{children}</div>
      </div>
    </div>
  );
}

function FooterLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: IconName;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-xs text-sm text-on-ground transition-colors duration-[120ms] ease-out hover:text-accent-lift focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
    >
      <Icon name={icon} size={15} className="text-accent-lift" />
      {children}
    </a>
  );
}
