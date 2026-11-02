import Image from "next/image";
import Link from "next/link";
import { MonogramTile } from "@/components/media/Placeholders";
import { Icon } from "@/components/ui/Icon";
import type { Person } from "@/lib/data/people";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { shouldUnoptimizeImage } from "@/lib/media";

/**
 * A person, as a portrait over a hairline — not a bordered card.
 *
 * Card borders are not this system's divider language (design.md), and a
 * bordered box wrapping a bordered image is the card-in-card pattern the slop
 * test fails. The rule under the portrait does the containing work, and it turns
 * teal on hover so the affordance is a landmark rather than a lift or a shadow.
 *
 * `photoUrl` is already absolutised by lib/data/people.ts, so no mediaUrl() here.
 */
export function PersonCard({
  person,
  lang,
  viewProfile,
  index = 0,
}: {
  person: Person;
  lang: Locale;
  viewProfile: string;
  index?: number;
}) {
  return (
    <Link
      href={localePath(lang, `/people/${person.slug}`)}
      data-reveal
      style={{ "--i": index } as React.CSSProperties}
      className="group block overflow-hidden rounded-card border border-rule bg-paper transition-colors duration-200 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-paper-2">
        {person.photoUrl ? (
          <Image
            src={person.photoUrl}
            alt={person.name}
            fill
            unoptimized={shouldUnoptimizeImage(person.photoUrl)}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-[420ms] ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <MonogramTile name={person.name} seed={person.slug} className="h-full w-full" />
        )}
      </div>

      <div className="p-md">
      <h3 className="text-lg leading-snug opsz-display-s underline decoration-transparent decoration-1 underline-offset-[0.3em] transition-[text-decoration-color] duration-[120ms] ease-out group-hover:decoration-accent">
        {person.name}
      </h3>
      <p className="mt-2xs text-sm text-ink-3">{person.title}</p>

      <span className="mt-sm inline-flex items-center gap-2xs text-sm font-medium text-accent-deep">
        {viewProfile}
        <Icon
          name="arrow-right"
          size={15}
          className="transition-transform duration-[120ms] ease-out group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0"
        />
      </span>
      </div>
    </Link>
  );
}
