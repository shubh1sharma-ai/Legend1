import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Rule } from "@/components/ui/Rule";

/**
 * The opening fold for every page except the homepage.
 *
 * Replaces the dark navy slab that each page previously hand-rolled — eight
 * copies of the same block, all with an eyebrow, all identical. One component,
 * set on paper, with the display title carrying the weight instead of a colour
 * inversion. Reserving the dark ground for one deliberate fold per page is what
 * keeps it meaning something.
 *
 * `meta` is for the small ruled line under the title — a category, a date, a
 * count. It is not an eyebrow, and it sits below rather than above.
 */
export function PageHeader({
  eyebrow,
  title,
  lede,
  meta,
  aside,
  size = "default",
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  meta?: ReactNode;
  /** Optional right-hand column — a back-link, a filter, a contact action. */
  aside?: ReactNode;
  /** `compact` for detail pages, where the body is the point. */
  size?: "default" | "compact";
}) {
  const large = size === "default";

  return (
    <header className="bg-paper">
      <Container
        className={`grid gap-xl ${large ? "pt-2xl pb-2xl md:pt-3xl" : "pt-xl pb-lg md:pt-2xl"} ${
          aside ? "lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end" : ""
        }`}
      >
        <div className="min-w-0">
          {eyebrow ? (
            <p className="font-outlier text-xs uppercase tracking-[0.16em] text-accent-deep">
              {eyebrow}
            </p>
          ) : null}

          <h1
            className={`text-balance leading-[1.02] opsz-display ${
              eyebrow ? "mt-md" : ""
            } ${large ? "text-display-s" : "text-2xl md:text-3xl"}`}
          >
            {title}
          </h1>

          {lede ? (
            <p className="mt-lg max-w-[56ch] text-pretty text-md leading-relaxed text-ink-2">
              {lede}
            </p>
          ) : null}

          {meta ? (
            <div className="mt-lg flex flex-wrap items-center gap-x-lg gap-y-xs text-sm text-ink-3">
              {meta}
            </div>
          ) : null}
        </div>

        {aside ? <div className="shrink-0">{aside}</div> : null}
      </Container>

      <Container>
        <Rule tone="strong" />
      </Container>
    </header>
  );
}
