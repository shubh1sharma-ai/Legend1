import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { getOpenings } from "@/lib/data/careers";
import { getSite } from "@/lib/data/site";
import { jobPostingJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/seo/site-url";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  if (!isLocale(raw)) return {};
  return buildPageMetadata({
    lang: raw,
    path: "/careers",
    title: "Careers",
    description: "Current openings at Indo Legal Services, Delhi.",
  });
}

const reasons = [
  {
    title: "Real client exposure",
    body: "Associates work directly on client matters from an early stage, not behind layers of review.",
  },
  {
    title: "Breadth across the practice",
    body: "You'll move between transactional and litigation work rather than being siloed into one narrow area.",
  },
  {
    title: "A firm that's still building",
    body: "Join at a stage where individual contribution is still visible in how the practice grows.",
  },
];

export default async function CareersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const [openings, site] = await Promise.all([getOpenings(), getSite()]);
  const posted = new Date().toISOString().slice(0, 10);

  return (
    <>
      {openings.map((opening) => (
        <JsonLd
          key={opening.slug}
          data={jobPostingJsonLd({
            title: opening.title,
            description: opening.description || opening.summary,
            datePosted: posted,
            employmentType: opening.type.toUpperCase().includes("PART")
              ? "PART_TIME"
              : "FULL_TIME",
            jobLocation: opening.location,
            url: absoluteUrl(localePath(lang, "/careers")),
          })}
        />
      ))}
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            Careers
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            Build your practice with us
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            We&apos;re a growing Delhi practice looking for people who want direct
            responsibility on client matters early in their career.
          </p>
        </Container>
      </section>

      <Section>
        <SectionHeading eyebrow="Why ILS" title="What it's like to work here" />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {reasons.map((reason) => (
            <div key={reason.title} className="border-t border-line pt-6">
              <h3 className="font-serif text-lg text-navy-950">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                {reason.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="Openings" title="Current opportunities" />
        <div className="mt-10 space-y-6">
          {openings.map((opening) => (
            <div
              key={opening.slug}
              className="flex flex-col justify-between gap-6 rounded-sm border border-line bg-white p-7 md:flex-row md:items-center"
            >
              <div>
                <h3 className="font-serif text-xl text-navy-950">
                  {opening.title}
                </h3>
                <p className="mt-1 text-sm text-ink/55">
                  {opening.type} · {opening.location}
                </p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/65">
                  {opening.summary}
                </p>
              </div>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(
                  `Application: ${opening.title}`
                )}`}
                className="whitespace-nowrap rounded-sm bg-brass-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brass-400"
              >
                Apply Now
              </a>
            </div>
          ))}
          {openings.length === 0 ? (
            <p className="text-sm text-ink/55">No open roles right now.</p>
          ) : null}
        </div>
        <p className="mt-8 text-sm text-ink/55">
          Don&apos;t see a role that fits? Send your CV to{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-navy-950">
            {site.email}
          </a>{" "}
          — we review applications on a rolling basis.
        </p>
      </Section>
    </>
  );
}
