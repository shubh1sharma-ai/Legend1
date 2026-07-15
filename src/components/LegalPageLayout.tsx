import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { LegalPageContent } from "@/lib/data/legal";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function LegalPageLayout({ page }: { page: LegalPageContent }) {
  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <h1 className="max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            {page.title}
          </h1>
          <p className="mt-6 text-sm text-white/60">
            Last updated {formatDate(page.lastUpdated)}
          </p>
        </Container>
      </section>

      <Section>
        <div className="mx-auto max-w-2xl space-y-10">
          <p className="text-base leading-relaxed text-ink/70">{page.intro}</p>
          {page.body.map((section) => (
            <div key={section.heading}>
              <h2 className="font-serif text-lg text-navy-950">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-sm leading-relaxed text-ink/70">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
