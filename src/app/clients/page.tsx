import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { clients, sectorsServed } from "@/lib/data/clients";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Sectors and clients Indo Legal Services advises, across corporate, transactional, and dispute matters.",
};

export default function ClientsPage() {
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
          {clients.map((client, index) => (
            <div
              key={`${client.name}-${index}`}
              className="flex flex-col items-center justify-center gap-2 rounded-sm border border-line bg-paper p-8 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-950/5 text-xs font-semibold uppercase tracking-wide text-navy-950/40">
                Logo
              </div>
              <p className="text-sm font-medium text-ink/70">{client.name}</p>
              <p className="text-xs text-ink/45">{client.sector}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink/50">
          Client names and logos above are placeholders — replace via the
          admin panel (once built) or update this page directly once client
          permissions are confirmed.
        </p>
      </Section>
    </>
  );
}
