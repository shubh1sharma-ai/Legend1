import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TestimonialCard } from "@/components/attorna/TestimonialCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getTestimonials } from "@/lib/data/testimonials";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = await getDictionary(raw);
  return buildPageMetadata({
    lang: raw,
    path: "/testimonials",
    title: dict.testimonials.title,
    description: dict.testimonials.metaDescription,
  });
}

export default async function TestimonialsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  const [testimonials, dict] = await Promise.all([
    getTestimonials(),
    getDictionary(lang),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={dict.testimonials.eyebrow}
        title={dict.testimonials.headline}
        lede={dict.testimonials.lead}
      />

      <Section>
        <Container>
          {testimonials.length === 0 ? (
            <p className="max-w-[52ch] text-md text-ink-3">{dict.testimonials.empty}</p>
          ) : (
            <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial, position) => (
                <TestimonialCard
                  key={`${testimonial.authorName}-${position}`}
                  testimonial={testimonial}
                  index={position}
                />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
