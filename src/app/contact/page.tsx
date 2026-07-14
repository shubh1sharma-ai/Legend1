import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Indo Legal Services in Delhi.",
};

const mapQuery = encodeURIComponent(
  `${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postalCode}`,
);

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            Contact Us
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            Let&apos;s talk about your matter
          </h1>
        </Container>
      </section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <h2 className="font-serif text-2xl text-navy-950">Our Office</h2>
            <address className="mt-5 space-y-1 text-base not-italic leading-relaxed text-ink/70">
              <p>{site.address.line1}</p>
              <p>{site.address.line2}</p>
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
                Office Hours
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
            <h2 className="font-serif text-2xl text-navy-950">Send an Enquiry</h2>
            <p className="mt-2 text-sm text-ink/60">
              We&apos;ll route your enquiry to the right practice group.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
