import { TestimonialCard } from "@/components/attorna/TestimonialCard";
import type { Testimonial } from "@/lib/data/testimonials";
import { Icon } from "@/components/ui/Icon";

/** One featured quote + supporting cards — breaks the uniform three-up grid. */
export function TestimonialShowcase({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;

  const [featured, ...rest] = items;

  return (
    <div className="grid gap-lg lg:grid-cols-12 lg:gap-xl">
      <figure
        data-reveal
        style={{ "--i": 0 } as React.CSSProperties}
        className="on-dark-surface relative overflow-hidden rounded-card border border-rule bg-ground p-xl text-on-ground-2 lg:col-span-7 lg:p-2xl"
      >
        <Icon name="quote" size={36} className="text-accent-lift" aria-hidden="true" />
        <blockquote className="mt-lg">
          <p className="text-pretty font-display text-xl leading-snug !text-on-ground opsz-display-s md:text-2xl lg:text-3xl">
            {featured.quote}
          </p>
        </blockquote>
        <figcaption className="mt-xl border-t border-on-ground-rule pt-lg">
          <p className="font-semibold text-on-ground">{featured.authorName}</p>
          {featured.authorTitle ? (
            <p className="mt-2xs text-sm text-on-ground-2">{featured.authorTitle}</p>
          ) : null}
        </figcaption>
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-2xl"
          aria-hidden="true"
        />
      </figure>

      <div className="grid gap-lg lg:col-span-5">
        {rest.slice(0, 2).map((item, index) => (
          <TestimonialCard key={`${item.authorName}-${index}`} testimonial={item} index={index + 1} />
        ))}
      </div>
    </div>
  );
}
