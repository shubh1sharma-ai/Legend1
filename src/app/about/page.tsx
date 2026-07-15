import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { practiceAreas } from "@/lib/data/practice-areas";
import { site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Indo Legal Services is a Delhi-headquartered corporate law firm founded in 2013, advising on transactions, regulation, and disputes.",
};

const yearsActive = new Date().getFullYear() - site.founded;

const values = [
  {
    title: "Partner-led matters",
    body: "Every engagement is led by a partner who remains accountable for it — advice isn't handed down through layers.",
  },
  {
    title: "Commercial, not academic",
    body: "We advise on what a client can act on, not just what the law permits — legal analysis in service of a business decision.",
  },
  {
    title: "Transparent by default",
    body: "Clients receive structured updates as a matter of course, not only when they ask for one.",
  },
];

const forums = Array.from(
  new Set(practiceAreas.flatMap((area) => area.forums ?? [])),
).sort();

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            About Us
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            A firm built to stay close to every matter it takes on
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            {site.positioning}
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <SectionHeading eyebrow="Our Story" title="Founded in Delhi, built on direct relationships" />
          <div className="space-y-5 text-base leading-relaxed text-ink/70">
            <p>
              Indo Legal Services was founded in {site.founded} by Ashutosh
              Gupta and has grown over {yearsActive} years into a full-service
              practice covering corporate advisory, transactional work, and
              litigation. The firm is headquartered in Mayur Vihar, Delhi.
            </p>
            <p>
              Rather than growing through offices, we&apos;ve grown through
              the range of matters our lawyers are trusted to handle — from
              structuring a transaction to representing a client once a
              dispute reaches court. That range is deliberate: clients
              rarely face a purely transactional or purely contentious
              problem, and we think a firm should be able to follow the
              matter wherever it goes.
            </p>
            <p>
              As the firm grows its presence across India, our approach
              stays the same — partners remain directly involved, and
              clients are kept informed at every stage rather than only at
              major milestones.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-navy-950 text-white">
        <SectionHeading invert eyebrow="What We Value" title="How we approach the work" />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="border-t border-white/15 pt-6">
              <h3 className="font-serif text-lg text-white">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Where We Appear"
          title="Courts, tribunals, and regulatory forums"
          description="Our litigation and advisory teams regularly appear before the following forums."
        />
        <div className="mt-10 flex flex-wrap gap-3">
          {forums.map((forum) => (
            <span
              key={forum}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink/75"
            >
              {forum}
            </span>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="More About the Firm" title="Explore further" />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            { href: "/notable-matters", label: "Notable Matters", body: "A sense of the matters our teams handle." },
            { href: "/clients", label: "Clients", body: "Sectors and clients we advise." },
            { href: "/testimonials", label: "Testimonials", body: "What clients say about working with us." },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-sm border border-line bg-paper p-6 transition-colors hover:border-navy-950"
            >
              <h3 className="font-serif text-lg text-navy-950">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{item.body}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-navy-950 opacity-0 transition-opacity group-hover:opacity-100">
                View →
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
