import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import type { PracticeArea } from "@/lib/data/practice-areas";
import type { Site } from "@/lib/data/site";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { Logo } from "./Logo";

type NavItem = { label: string; href: string };

/** Attorna-style four-column footer with ILS tokens. */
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
  const featuredAreas = areas.slice(0, 6);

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
      <Container className="grid gap-2xl py-3xl md:grid-cols-2 lg:grid-cols-4">
        <div className="w-full min-w-[min(100%,18rem)] lg:max-w-sm">
          <Logo inverted lang={lang} wordmark={wordmark} layout="stacked" />
          <p className="mt-lg max-w-prose text-pretty text-base leading-relaxed text-on-ground-2">
            {site.positioning}
          </p>
          {socials.length > 0 ? (
            <div className="mt-lg flex items-center gap-sm">
              {socials.map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={name[0].toUpperCase() + name.slice(1)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-card border border-on-ground-rule text-on-ground-2 transition-colors hover:border-accent-lift hover:text-accent-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <Icon name={name} size={17} />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div>
          <FooterHeading>{labels.practiceAreas}</FooterHeading>
          <ul className="mt-md space-y-2xs text-sm">
            {featuredAreas.map((area) => (
              <li key={area.slug}>
                <Link
                  href={localePath(lang, `/practice-areas/${area.slug}`)}
                  className="transition-colors hover:text-accent-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={localePath(lang, "/practice-areas")}
            className="mt-md inline-flex items-center gap-2xs text-sm font-medium text-accent-lift"
          >
            {labels.viewAllPracticeAreas}
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>

        <div>
          <FooterHeading>{labels.firm}</FooterHeading>
          <ul className="mt-md space-y-2xs text-sm">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-accent-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>{labels.office}</FooterHeading>
          <address className="mt-md space-y-sm break-words text-sm not-italic leading-relaxed">
            <p>
              {site.address.line1}
              {site.address.line2 ? <>, {site.address.line2}</> : null}
            </p>
            <p>
              {site.address.city} <span className="tnum">{site.address.postalCode}</span>,{" "}
              {site.address.country}
            </p>
          </address>
          <div className="mt-md space-y-2xs text-sm">
            <a
              href={`tel:${site.phoneHref}`}
              className="tnum block transition-colors hover:text-accent-lift"
            >
              {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="block break-words transition-colors hover:text-accent-lift"
            >
              {site.email}
            </a>
          </div>
          {site.hours.length > 0 ? (
            <p className="mt-md text-sm">
              <span className="font-outlier text-xs uppercase tracking-[0.12em] text-accent-lift">
                {labels.officeHours}
              </span>
              <br />
              {site.hours.map((hour, index) => (
                <span key={hour.days}>
                  {index > 0 ? <br /> : null}
                  {hour.days}: <span className="tnum">{hour.time}</span>
                </span>
              ))}
            </p>
          ) : null}
        </div>
      </Container>

      <div className="border-t border-on-ground-rule">
        <Container className="flex flex-col gap-md py-lg text-xs leading-relaxed lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[62ch]">
            {labels.disclaimerBlurb}{" "}
            <Link
              href={localePath(lang, "/disclaimer")}
              className="underline underline-offset-2 hover:text-accent-lift"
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
                className="whitespace-nowrap hover:text-accent-lift"
              >
                {item.label}
              </Link>
            ))}
            <span className="tnum whitespace-nowrap text-on-ground-2/70">
              {labels.copyright.replace("{year}", String(year))}
            </span>
          </div>
        </Container>
      </div>
      <div className="h-1 bg-accent" aria-hidden="true" />
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-outlier text-xs uppercase tracking-[0.16em] text-accent-lift">{children}</p>
  );
}
