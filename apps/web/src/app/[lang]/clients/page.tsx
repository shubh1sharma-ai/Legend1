import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getClients, getSectorsServed } from "@/lib/data/clients";
import { mediaUrl } from "@/lib/api";
import { shouldUnoptimizeImage } from "@/lib/media";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Sectors and clients Indo Legal Services advises, across corporate, transactional, and dispute matters.",
};

export const revalidate = 60;

export default async function ClientsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const [clients, sectorsServed] = await Promise.all([
    getClients(),
    getSectorsServed(),
  ]);

  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            Clients
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            Trusted across sectors
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            We advise Indian and international businesses across a range of
            industries, subject to the confidentiality every engagement
            requires.
          </p>
        </Container>
      </section>

      <Section>
        <SectionHeading eyebrow="Sectors Served" title="Industries we regularly advise" />
        <div className="mt-10 flex flex-wrap gap-3">
          {sectorsServed.map((sector) => (
            <span
              key={sector}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink/75"
            >
              {sector}
            </span>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading
          eyebrow="Client Roster"
          title="Clients we're able to name"
          description="Shown with permission. Many engagements remain confidential and are not listed here."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client, index) => {
            const logo = mediaUrl(client.logoUrl);
            const inner = (
              <>
                {logo ? (
                  <Image
                    src={logo}
                    alt=""
                    width={120}
                    height={60}
                    className="h-12 w-auto object-contain"
                    unoptimized={shouldUnoptimizeImage(logo)}
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-950/5 text-xs font-semibold uppercase tracking-wide text-navy-950/40">
                    Logo
                  </div>
                )}
                <p className="text-sm font-medium text-ink/70">{client.name}</p>
                {client.sector ? (
                  <p className="text-xs text-ink/45">{client.sector}</p>
                ) : null}
              </>
            );
            return client.websiteUrl ? (
              <a
                key={`${client.name}-${index}`}
                href={client.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-2 rounded-sm border border-line bg-paper p-8 text-center transition-colors hover:border-navy-950"
              >
                {inner}
              </a>
            ) : (
              <div
                key={`${client.name}-${index}`}
                className="flex flex-col items-center justify-center gap-2 rounded-sm border border-line bg-paper p-8 text-center"
              >
                {inner}
              </div>
            );
          })}
        </div>
        {clients.length === 0 ? (
          <p className="mt-8 text-sm text-ink/50">
            Client names will appear here once published from the admin panel.
          </p>
        ) : null}
      </Section>
    </>
  );
}
