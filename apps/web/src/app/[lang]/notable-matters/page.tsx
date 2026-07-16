import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { notableMatters } from "@/lib/data/notable-matters";

export const metadata: Metadata = {
  title: "Notable Matters",
  description:
    "Representative matters handled by Indo Legal Services, described in general terms.",
};

export default async function NotableMattersPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            Notable Matters
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            Representative work
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            A general sense of the matters our teams handle, described
            without confidential or client-identifying detail.
          </p>
        </Container>
      </section>

      <Section>
        <div className="space-y-6">
          {notableMatters.map((matter) => (
            <div
              key={matter.slug}
              className="rounded-sm border border-line bg-white p-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brass-500">
                {matter.practiceArea} · {matter.year}
              </p>
              <h3 className="mt-3 font-serif text-xl text-navy-950">
                {matter.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
                {matter.summary}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink/50">
          These entries are placeholders pending compliance review. The Bar
          Council of India&apos;s rules restrict how law firms describe past
          matters and outcomes — please have specific matter details
          reviewed before publishing.
        </p>
      </Section>
    </>
  );
}
