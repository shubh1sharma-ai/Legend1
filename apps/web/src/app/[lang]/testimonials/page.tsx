import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { mediaUrl } from "@/lib/api";
import { getTestimonials, type Testimonial } from "@/lib/data/testimonials";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { initialsFrom } from "@/lib/placeholder";
import { shouldUnoptimizeImage } from "@/lib/media";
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

/**
 * Macrostructure: 10 · Specimen, using T1 · Pull-quote with marginalia.
 *
 * Quotes run at display size in the wide column with attribution in the margin,
 * alternating side so a column of them does not settle into a rhythm. Nothing
 * is invented — every quote here comes from a Testimonial row in the CMS, and an
 * empty table renders the empty state rather than sample praise.
 */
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
            <div className="max-w-[68rem]">
              {testimonials.map((testimonial, position) => (
                <Quote
                  key={`${testimonial.authorName}-${position}`}
                  testimonial={testimonial}
                  index={position}
                />
              ))}
              <Rule />
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}

function Quote({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  const photo = mediaUrl(testimonial.photoUrl);
  const rating =
    typeof testimonial.rating === "number"
      ? Math.max(0, Math.min(5, Math.round(testimonial.rating)))
      : null;

  return (
    <figure
      data-reveal
      style={{ "--i": Math.min(index, 4) } as React.CSSProperties}
      className="grid gap-lg border-t border-rule py-2xl md:grid-cols-[minmax(0,1fr)_minmax(0,15rem)] md:gap-2xl"
    >
      <blockquote className="min-w-0">
        <span aria-hidden="true" className="mb-md block text-accent">
          <Icon name="quote" size={28} />
        </span>
        <p className="text-pretty font-display text-xl leading-snug text-ink opsz-display-s md:text-2xl">
          {testimonial.quote}
        </p>
      </blockquote>

      <figcaption className="flex items-start gap-md md:flex-col md:items-start md:gap-sm md:border-l md:border-rule md:pl-lg">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-paper-2">
          {photo ? (
            <Image
              src={photo}
              alt=""
              fill
              unoptimized={shouldUnoptimizeImage(photo)}
              sizes="3rem"
              className="object-cover"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center bg-sage font-display text-sm text-paper">
              {initialsFrom(testimonial.authorName)}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <p className="font-medium text-ink">{testimonial.authorName}</p>
          {testimonial.authorTitle ? (
            <p className="mt-2xs text-sm text-ink-3">{testimonial.authorTitle}</p>
          ) : null}

          {rating !== null ? (
            <p
              className="mt-xs flex gap-3xs text-accent"
              aria-label={`${rating} out of 5`}
            >
              {Array.from({ length: 5 }, (_, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={`h-1 w-4 ${i < rating ? "bg-accent" : "bg-rule"}`}
                />
              ))}
            </p>
          ) : null}
        </div>
      </figcaption>
    </figure>
  );
}
