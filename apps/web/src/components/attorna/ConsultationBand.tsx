import Link from "next/link";
import { SitePhotoBackdrop } from "@/components/media/SitePhoto";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Container";
import type { Site } from "@/lib/data/site";
import { consultationBandPhoto } from "@/lib/site-images";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";

export function ConsultationBand({
  lang,
  site,
  title,
  body,
  ctaLabel,
}: {
  lang: Locale;
  site: Site;
  title: string;
  body: string;
  ctaLabel: string;
}) {
  const hoursLine =
    site.hours.length > 0
      ? site.hours.map((h) => `${h.days} ${h.time}`).join(" · ")
      : null;

  return (
    <section className="on-dark-surface relative overflow-hidden bg-ground text-on-ground-2">
      <div className="pointer-events-none absolute inset-0">
        <SitePhotoBackdrop photo={consultationBandPhoto} scrimClassName="bg-ground/92" />
      </div>
      <Container className="relative grid gap-2xl py-3xl lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-4xl">
        <div>
          <h2 className="text-balance text-2xl leading-tight !text-on-ground opsz-display-s md:text-3xl">
            {title}
          </h2>
          <p className="mt-lg max-w-[48ch] text-pretty leading-relaxed">{body}</p>
          <Link
            href={localePath(lang, "/contact")}
            className="mt-xl inline-flex min-h-[44px] items-center justify-center gap-xs rounded-card bg-accent px-xl py-sm text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            {ctaLabel}
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>

        <ul className="space-y-md text-sm">
          <li className="flex items-start gap-sm">
            <Icon name="phone" size={18} className="mt-0.5 shrink-0 text-accent-lift" />
            <a
              href={`tel:${site.phoneHref}`}
              className="tnum text-on-ground transition-colors hover:text-accent-lift"
            >
              {site.phone}
            </a>
          </li>
          <li className="flex items-start gap-sm">
            <Icon name="mail" size={18} className="mt-0.5 shrink-0 text-accent-lift" />
            <a
              href={`mailto:${site.email}`}
              className="break-all text-on-ground transition-colors hover:text-accent-lift"
            >
              {site.email}
            </a>
          </li>
          {hoursLine ? (
            <li className="flex items-start gap-sm">
              <Icon name="clock" size={18} className="mt-0.5 shrink-0 text-accent-lift" />
              <span>{hoursLine}</span>
            </li>
          ) : null}
          <li className="flex items-start gap-sm">
            <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-accent-lift" />
            <address className="not-italic leading-relaxed">
              {site.address.line1}
              {site.address.line2 ? `, ${site.address.line2}` : ""}, {site.address.city}{" "}
              <span className="tnum">{site.address.postalCode}</span>
            </address>
          </li>
        </ul>
      </Container>
      <div className="h-1 bg-accent" aria-hidden="true" />
    </section>
  );
}
