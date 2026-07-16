import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { PracticeArea } from "@/lib/data/practice-areas";
import type { Site } from "@/lib/data/site";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { Logo } from "./Logo";

type NavItem = { label: string; href: string };

export function Footer({
  lang,
  site,
  wordmark,
  featuredAreas,
  footerNav,
  legalNav,
  labels,
}: {
  lang: Locale;
  site: Site;
  wordmark: string;
  featuredAreas: PracticeArea[];
  footerNav: NavItem[];
  legalNav: NavItem[];
  labels: {
    practiceAreas: string;
    firm: string;
    office: string;
    viewAllPracticeAreas: string;
    copyright: string;
    disclaimerBlurb: string;
    readDisclaimer: string;
  };
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-900 bg-navy-950 text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo inverted lang={lang} wordmark={wordmark} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            {site.positioning}
          </p>
          <div className="mt-6 flex gap-4 text-sm text-white/60">
            {site.social.linkedin ? (
              <a href={site.social.linkedin} className="hover:text-white">
                LinkedIn
              </a>
            ) : null}
            {site.social.instagram ? (
              <a href={site.social.instagram} className="hover:text-white">
                Instagram
              </a>
            ) : null}
            {site.social.facebook ? (
              <a href={site.social.facebook} className="hover:text-white">
                Facebook
              </a>
            ) : null}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            {labels.practiceAreas}
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {featuredAreas.map((area) => (
              <li key={area.slug}>
                <Link
                  href={localePath(lang, `/practice-areas/${area.slug}`)}
                  className="hover:text-white"
                >
                  {area.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={localePath(lang, "/practice-areas")}
                className="font-medium text-brass-300 hover:text-white"
              >
                {labels.viewAllPracticeAreas}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            {labels.firm}
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            {labels.office}
          </h3>
          <address className="mt-5 space-y-1 text-sm not-italic text-white/70">
            <p>{site.address.line1}</p>
            {site.address.line2 ? <p>{site.address.line2}</p> : null}
            <p>
              {site.address.city} {site.address.postalCode}, {site.address.country}
            </p>
          </address>
          <div className="mt-4 space-y-1 text-sm text-white/70">
            <p>
              <a href={`tel:${site.phoneHref}`} className="hover:text-white">
                {site.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-4 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>{labels.copyright.replace("{year}", String(year))}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legalNav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </Container>
        <Container className="pb-6 text-xs text-white/40">
          <p>
            {labels.disclaimerBlurb}{" "}
            <Link
              href={localePath(lang, "/disclaimer")}
              className="underline hover:text-white/70"
            >
              {labels.readDisclaimer}
            </Link>
            .
          </p>
        </Container>
      </div>
    </footer>
  );
}
