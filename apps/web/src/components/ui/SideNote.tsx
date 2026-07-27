import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { Rule } from "@/components/ui/Rule";

/**
 * The margin rail on Long Document pages — capabilities, forums, credentials,
 * contact.
 *
 * Deliberately not a bordered card. The detail pages previously wrapped each of
 * these in `border border-line bg-white p-7`, which put a box inside the page's
 * own boxed layout (card-in-card, slop-test gate 4) and made every rail item
 * shout at the same volume as the prose it was annotating. A rule and a tracked
 * label do the same job and stay subordinate to the body copy, which is the
 * point of marginalia.
 */
export function SideNote({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <Rule tone="strong" />
      <h2 className="mt-md font-outlier text-xs uppercase tracking-[0.14em] text-accent-deep">
        {title}
      </h2>
      <div className="mt-md text-sm leading-relaxed text-ink-2">{children}</div>
    </section>
  );
}

/**
 * A list inside a SideNote. Items are marked with a short accent rule rather
 * than a bullet, so the divider language holds all the way down.
 */
export function SideNoteList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-sm">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-sm">
          <span className="mt-[0.7em] h-px w-md bg-accent" aria-hidden="true" />
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** A labelled contact row inside a SideNote. */
export function SideNoteLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: "mail" | "phone" | "arrow-right" | "pin";
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-xs text-sm font-medium text-accent-deep underline decoration-1 underline-offset-[0.3em] transition-[text-decoration-thickness] duration-[120ms] ease-out hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
    >
      <Icon name={icon} size={15} />
      {children}
    </a>
  );
}
