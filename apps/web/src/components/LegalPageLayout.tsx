import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { LegalPageContent } from "@/lib/data/legal";

/**
 * Macrostructure: 02 · Long Document (content family).
 *
 * Privacy, terms, and disclaimer. Numbered sections and a contents rail —
 * statutory pages are reference documents, and people arrive at them looking for
 * one clause rather than to read start to finish.
 *
 * The rail is plain anchor links to `<section id>`, so it works without JS and
 * the URL is shareable down to the clause. `scroll-mt` keeps the target clear of
 * the sticky masthead nav row.
 */
export function LegalPageLayout({ page }: { page: LegalPageContent }) {
  const parsed = new Date(page.lastUpdated);
  const valid = !Number.isNaN(parsed.getTime());
  const formatted = valid
    ? parsed.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : null;

  const sectionId = (heading: string, index: number) =>
    `s${index + 1}-${heading
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")}`;

  return (
    <>
      <PageHeader
        size="compact"
        title={page.title}
        meta={
          formatted ? (
            <>
              <span className="font-outlier text-xs uppercase tracking-[0.14em]">
                Last updated
              </span>
              <time dateTime={parsed.toISOString().slice(0, 10)} className="tnum">
                {formatted}
              </time>
            </>
          ) : undefined
        }
      />

      <Section>
        <Container>
          <div className="grid gap-2xl lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-4xl">
            {/* Contents rail — first in the DOM so it is reachable by keyboard
                before the body, and ordered second visually on wide screens. */}
            {page.body.length > 1 ? (
              <nav
                aria-label="Contents"
                className="self-start lg:sticky lg:top-[6rem] lg:order-first"
              >
                <p className="font-outlier text-xs uppercase tracking-[0.14em] text-ink-3">
                  Contents
                </p>
                <ol className="mt-md grid gap-2xs">
                  {page.body.map((section, index) => (
                    <li key={section.heading}>
                      <a
                        href={`#${sectionId(section.heading, index)}`}
                        className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-baseline py-2xs text-sm text-ink-2 transition-colors duration-[120ms] ease-out hover:text-accent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                      >
                        <span className="tnum font-outlier text-xs text-ink-3">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-pretty">{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            <div className="min-w-0">
              <p className="max-w-[60ch] text-pretty text-md leading-relaxed text-ink-2">
                {page.intro}
              </p>

              {page.body.map((section, index) => (
                <section
                  key={section.heading}
                  id={sectionId(section.heading, index)}
                  className="mt-2xl scroll-mt-[6rem]"
                >
                  <h2 className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline text-xl leading-snug opsz-display-s">
                    <span className="tnum font-outlier text-xs text-ink-3">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-balance">{section.heading}</span>
                  </h2>
                  <div className="prose-doc mt-md lg:pl-[2.25rem]">
                    {section.paragraphs.map((paragraph, pIndex) => (
                      <p key={pIndex}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
