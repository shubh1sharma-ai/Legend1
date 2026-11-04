import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { getSite } from "@/lib/data/site";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { pageHeaderPhotos } from "@/lib/site-images";

export const revalidate = 60;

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
    path: "/contact",
    title: dict.contact.title,
    description: dict.contact.metaDescription,
  });
}

/**
 * Macrostructure: 10 · Specimen (marketing family).
 *
 * Office details in the narrow column, enquiry form in the wide one. The form
 * is no longer wrapped in a bordered panel — a rule and a heading separate it,
 * and the ruled fields carry the structure.
 *
 * The map is the one iframe on the site. It is lazy, its referrer is trimmed,
 * and it sits below the address so the address is still useful with the frame
 * blocked — which it will be for anyone running strict tracking protection.
 */
export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const [site, dict] = await Promise.all([getSite(), getDictionary(lang)]);

  const mapQuery = encodeURIComponent(
    [site.address.line1, site.address.line2, `${site.address.city} ${site.address.postalCode}`]
      .filter(Boolean)
      .join(", ")
  );

  const practiceOptions = Object.values(dict.practiceAreas.areas)
    .map((area) => area.name)
    .concat(lang === "hi" ? "अन्य" : "Other");

  return (
    <>
      <PageHeader
        eyebrow={dict.contact.eyebrow}
        title={dict.contact.headline}
        lede={dict.contact.enquiryLead}
        backgroundPhoto={pageHeaderPhotos.contact}
      />

      <Section>
        <Container>
          <div className="grid gap-2xl lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-4xl">
            {/* ── Office ───────────────────────────────────────────── */}
            <div>
              <h2 className="text-xl leading-tight opsz-display-s">
                {dict.contact.officeTitle}
              </h2>
              <div className="mt-md">
                <Rule tone="strong" />
              </div>

              <address className="mt-lg not-italic leading-relaxed text-ink-2">
                <p>{site.address.line1}</p>
                {site.address.line2 ? <p>{site.address.line2}</p> : null}
                <p>
                  {site.address.city} <span className="tnum">{site.address.postalCode}</span>,{" "}
                  {site.address.country}
                </p>
              </address>

              <div className="mt-lg grid justify-items-start gap-sm">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex items-center gap-xs font-medium text-accent-deep underline decoration-1 underline-offset-[0.3em] transition-[text-decoration-thickness] duration-[120ms] ease-out hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                >
                  <Icon name="phone" size={16} />
                  <span className="tnum">{site.phone}</span>
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-xs font-medium text-accent-deep underline decoration-1 underline-offset-[0.3em] transition-[text-decoration-thickness] duration-[120ms] ease-out hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                >
                  <Icon name="mail" size={16} />
                  {site.email}
                </a>
              </div>

              {site.hours.length > 0 ? (
                <div className="mt-xl">
                  <h3 className="font-outlier text-xs uppercase tracking-[0.14em] text-ink-3">
                    {dict.common.officeHours}
                  </h3>
                  <dl className="mt-sm">
                    {site.hours.map((slot) => (
                      <div
                        key={slot.days}
                        className="flex flex-wrap justify-between gap-x-lg gap-y-2xs border-b border-rule py-sm text-sm"
                      >
                        <dt className="text-ink-2">{slot.days}</dt>
                        <dd className="tnum text-ink">{slot.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              <div className="mt-xl border border-rule">
                <iframe
                  title="Office location"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  className="h-64 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* ── Enquiry ──────────────────────────────────────────── */}
            <div>
              <h2 className="text-xl leading-tight opsz-display-s">
                {dict.contact.enquiryTitle}
              </h2>
              <div className="mt-md">
                <Rule tone="strong" />
              </div>

              <div className="mt-xl">
                <ContactForm
                  email={site.email}
                  practiceOptions={practiceOptions}
                  labels={{
                    name: dict.contact.name,
                    email: dict.contact.email,
                    practiceArea: dict.contact.practiceArea,
                    message: dict.contact.message,
                    selectPractice: dict.contact.selectPractice,
                    sendEnquiry: dict.common.sendEnquiry,
                    sentHint: dict.contact.sentHint,
                  }}
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
