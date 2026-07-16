import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getTestimonials } from "@/lib/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What clients say about working with Indo Legal Services.",
};

export const revalidate = 60;

export default async function TestimonialsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const testimonials = await getTestimonials();

  return (
    <>
      <section className="bg-navy-950 text-white">
        <Container className="py-20 md:py-28">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-300">
            <span className="h-px w-8 bg-brass-300" aria-hidden="true" />
            Testimonials
          </p>
          <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl leading-tight md:text-5xl">
            What clients say
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Feedback from clients we&apos;ve had the opportunity to work with.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <figure
              key={`${testimonial.authorName}-${index}`}
              className="flex flex-col justify-between rounded-sm border border-line bg-white p-7"
            >
              <blockquote className="text-base leading-relaxed text-ink/75">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <p className="text-sm font-semibold text-navy-950">
                  {testimonial.authorName}
                </p>
                {testimonial.authorTitle ? (
                  <p className="text-xs text-ink/50">{testimonial.authorTitle}</p>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
        {testimonials.length === 0 ? (
          <p className="text-sm text-ink/50">Testimonials will appear here once published.</p>
        ) : null}
      </Section>
    </>
  );
}
