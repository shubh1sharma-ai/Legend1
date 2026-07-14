import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { practiceAreas } from "@/lib/data/practice-areas";
import { primaryNav } from "@/lib/data/nav";
import { site } from "@/lib/data/site";

export function Footer() {
  const featuredAreas = practiceAreas.slice(0, 6);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-900 bg-navy-950 text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="font-serif text-xl font-semibold text-white">
            Indo Legal Services
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            {site.positioning}
          </p>
          <div className="mt-6 flex gap-4 text-sm text-white/60">
            <a href={site.social.linkedin} className="hover:text-white">
              LinkedIn
            </a>
            <a href={site.social.instagram} className="hover:text-white">
              Instagram
            </a>
            <a href={site.social.facebook} className="hover:text-white">
              Facebook
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            Practice Areas
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {featuredAreas.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/practice-areas/${area.slug}`}
                  className="hover:text-white"
                >
                  {area.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/practice-areas"
                className="font-medium text-brass-300 hover:text-brass-200"
              >
                View all practice areas →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            Firm
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {primaryNav.map((item) => (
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
            Office
          </h3>
          <address className="mt-5 space-y-1 text-sm not-italic text-white/70">
            <p>{site.address.line1}</p>
            <p>{site.address.line2}</p>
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
        <Container className="flex flex-col gap-2 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} Indo Legal Services. All rights reserved.</p>
          <p>Attorney Advertising. Prior results do not guarantee a similar outcome.</p>
        </Container>
      </div>
    </footer>
  );
}
