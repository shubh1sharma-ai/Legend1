import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/ContactForm";
import { getSite } from "@/lib/data/site";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";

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

export const revalidate = 60;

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
    `${site.address.line1}, ${site.address.line2 ?? ""}, ${site.address.city} ${site.address.postalCode}`
  );

  const practiceOptions = Object.values(dict.practiceAreas.areas)
    .map((a) => a.name)
    .concat(lang === "hi" ? "अन्य" : "Other");

  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            {dict.contact.eyebrow}
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            {dict.contact.headline}
          </h1>
        </Container>
      </section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <h2 className="font-serif text-2xl text-navy-950">{dict.contact.officeTitle}</h2>
            <address className="mt-5 space-y-1 text-base not-italic leading-relaxed text-ink/70">
              <p>{site.address.line1}</p>
              {site.address.line2 ? <p>{site.address.line2}</p> : null}
              <p>
                {site.address.city} {site.address.postalCode}, {site.address.country}
              </p>
            </address>

            <div className="mt-6 space-y-2 text-base text-ink/70">
              <p>
                <a href={`tel:${site.phoneHref}`} className="font-semibold text-navy-950">
                  {site.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="font-semibold text-navy-950">
                  {site.email}
                </a>
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-ink/50">
                {dict.common.officeHours}
              </h3>
              <ul className="mt-3 space-y-1 text-sm text-ink/70">
                {site.hours.map((slot) => (
                  <li key={slot.days} className="flex justify-between gap-6">
                    <span>{slot.days}</span>
                    <span>{slot.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 overflow-hidden rounded-sm border border-line">
              <iframe
                title="Office location"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-sm border border-line bg-white p-8">
            <h2 className="font-serif text-2xl text-navy-950">{dict.contact.enquiryTitle}</h2>
            <p className="mt-2 text-sm text-ink/60">{dict.contact.enquiryLead}</p>
            <div className="mt-8">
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
      </Section>
    </>
  );
}
