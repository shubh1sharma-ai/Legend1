import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PracticeAreaCard } from "@/components/PracticeAreaCard";
import { PersonCard } from "@/components/PersonCard";
import { InsightCard } from "@/components/InsightCard";
import { practiceAreas } from "@/lib/data/practice-areas";
import { getPeople } from "@/lib/data/people";
import { getInsights } from "@/lib/data/insights";
import { site } from "@/lib/data/site";

// People and Insights sections are admin-managed (see docs/PHASE_2_ADMIN.md),
// so this page renders per-request rather than at build time.
export const dynamic = "force-dynamic";

const yearsActive = new Date().getFullYear() - site.founded;

const differentiators = [
  {
    title: "Direct partner access",
    body: "Matters are led by partners, not handed off — you work directly with the lawyer accountable for the outcome.",
  },
  {
    title: "Structured client updates",
    body: "Hearing-based and milestone-based updates by email or WhatsApp, so you always know where a matter stands.",
  },
  {
    title: "Secure case access",
    body: "Password-protected access to your case files and documents, available whenever you need them.",
  },
];

const heroStats = [
  { value: `${yearsActive}+`, label: "Years of Practice" },
  { value: `${practiceAreas.length}`, label: "Practice Areas" },
  { value: "1", label: "Office, Pan-India Reach" },
  { value: "5", label: "Courts & Tribunals" },
];

export default async function HomePage() {
  const [people, insights] = await Promise.all([getPeople(), getInsights()]);

  const featuredAreas = practiceAreas.slice(0, 6);
  const leadership = people.filter((p) => p.group === "Leadership").slice(0, 3);
  const latestInsights = insights.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
          aria-hidden="true"
        />
        <Container className="relative py-24 md:py-32">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            Corporate &amp; Commercial Law · New Delhi
          </p>
          <h1 className="mt-6 max-w-3xl text-balance font-serif text-4xl leading-[1.1] md:text-6xl">
            {site.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            {site.positioning} We advise clients across transactions,
            regulation, and disputes, with the responsiveness of a firm that
            keeps you informed at every step.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/practice-areas"
              className="rounded-sm bg-brass-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brass-400"
            >
              Explore Practice Areas
            </Link>
            <Link
              href="/contact"
              className="rounded-sm border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              Speak to Our Team
            </Link>
          </div>
        </Container>

        <div className="relative border-t border-white/10">
          <Container className="grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-3xl text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </Container>
        </div>
      </section>

      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Practice Areas"
            title="Advice across the full commercial lifecycle"
            description="From structuring a transaction to defending it in court, our practice groups work together rather than in silos."
          />
          <Link
            href="/practice-areas"
            className="whitespace-nowrap text-sm font-semibold text-navy-950 hover:text-brass-500"
          >
            View all practice areas →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredAreas.map((area) => (
            <PracticeAreaCard key={area.slug} area={area} />
          ))}
        </div>
      </Section>

      <Section className="bg-navy-950 text-white">
        <SectionHeading
          invert
          eyebrow="How We Work"
          title="Built around how clients actually want to be represented"
          description="Legal advice is only useful if it reaches you on time and in a form you can act on."
        />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {differentiators.map((item) => (
            <div key={item.title} className="border-t border-white/15 pt-6">
              <h3 className="font-serif text-lg text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="About the Firm"
            title="A Delhi practice built on direct relationships"
            description={site.positioning}
          />
          <div className="space-y-5 text-base leading-relaxed text-ink/70">
            <p>
              Indo Legal Services was founded in {site.founded} and has grown
              into a full-service practice spanning corporate advisory,
              transactional work, and litigation. Our lawyers appear before
              the Supreme Court of India, the High Courts, the National
              Company Law Tribunal and its Appellate Tribunal, the Debt
              Recovery Tribunal, and the Competition Commission of India.
            </p>
            <p>
              We are structured deliberately as a single, connected office —
              it keeps partners close to every matter and close to every
              client, even as the firm grows its reach across India.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-brass-500"
            >
              More about our firm →
            </Link>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our People"
            title="Meet the partners leading our practice"
          />
          <Link
            href="/people"
            className="whitespace-nowrap text-sm font-semibold text-navy-950 hover:text-brass-500"
          >
            View all our people →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((person) => (
            <PersonCard key={person.slug} person={person} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Insights" title="Recent thinking from our practice groups" />
          <Link
            href="/insights"
            className="whitespace-nowrap text-sm font-semibold text-navy-950 hover:text-brass-500"
          >
            View all insights →
          </Link>
        </div>
        <div className="mt-10">
          {latestInsights.map((insight) => (
            <InsightCard key={insight.slug} insight={insight} />
          ))}
        </div>
      </Section>

      <Section className="bg-navy-950 text-white">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="max-w-xl text-balance font-serif text-3xl leading-tight md:text-4xl">
              Speak with our team about your matter
            </h2>
            <p className="mt-4 max-w-lg text-white/65">
              Tell us what you&apos;re working on and we&apos;ll connect you
              with the right practice group.
            </p>
          </div>
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-sm bg-brass-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brass-400"
          >
            Contact Us
          </Link>
        </div>
      </Section>
    </>
  );
}
