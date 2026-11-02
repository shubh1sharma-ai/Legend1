import { Icon } from "@/components/ui/Icon";
import type { Testimonial } from "@/lib/data/testimonials";

export function TestimonialCard({
  testimonial,
  index = 0,
}: {
  testimonial: Testimonial;
  index?: number;
}) {
  const subtitle = [testimonial.authorTitle].filter(Boolean).join(" · ");

  return (
    <blockquote
      data-reveal
      style={{ "--i": index } as React.CSSProperties}
      className="flex h-full flex-col rounded-card border border-rule bg-paper p-xl"
    >
      <Icon name="quote" size={28} className="text-accent-lift" aria-hidden="true" />
      <p className="mt-md flex-1 text-pretty text-sm leading-relaxed text-ink-2 md:text-base">
        {testimonial.quote}
      </p>
      <footer className="mt-lg border-t border-rule pt-md">
        <cite className="not-italic font-medium text-ink">{testimonial.authorName}</cite>
        {subtitle ? <p className="mt-2xs text-sm text-ink-3">{subtitle}</p> : null}
      </footer>
    </blockquote>
  );
}
