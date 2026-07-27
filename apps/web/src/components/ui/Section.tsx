import type { ReactNode } from "react";
import { Container } from "./Container";
import { Rule } from "./Rule";

type Tone = "paper" | "paper-2" | "ground";

/**
 * A band of the page.
 *
 * Rhythm is deliberately uneven — `--space-3xl` above a section head and
 * `--space-2xl` below it. Equal padding on every section is what makes a page
 * read as generated, so `pad` exists to break the pattern on purpose rather than
 * by accident.
 */
export function Section({
  children,
  className = "",
  tone = "paper",
  pad = "default",
  id,
  ruled = false,
}: {
  children: ReactNode;
  className?: string;
  tone?: Tone;
  /** `tight` and `loose` are for breaking the rhythm, not for fine-tuning. */
  pad?: "default" | "tight" | "loose" | "none";
  id?: string;
  /** Hairline above the section. The Specimen family's divider language. */
  ruled?: boolean;
}) {
  const tones: Record<Tone, string> = {
    paper: "bg-paper text-ink-2",
    "paper-2": "bg-paper-2 text-ink-2",
    ground: "bg-ground text-on-ground-2",
  };

  const pads = {
    none: "",
    tight: "py-2xl",
    default: "py-3xl",
    loose: "pt-4xl pb-3xl",
  };

  return (
    <section id={id} className={`${tones[tone]} ${pads[pad]} ${className}`}>
      {ruled ? (
        <Container className="pb-2xl">
          <Rule tone={tone === "ground" ? "inverse" : "default"} />
        </Container>
      ) : null}
      {children}
    </section>
  );
}

/**
 * Section head — stacked, single column, always.
 *
 * Stock Specimen puts a numbered label in the left margin beside the heading.
 * That eyebrow-left / heading-right pattern is the single most reliable
 * templated-editorial tell (Hallmark slop-test gate 54), so it is not available
 * here: `eyebrow` renders above the title, in the same column, or not at all.
 *
 * Eyebrows are capped at two per page by convention — the previous build put one
 * on every section, which is a large part of why it read as a template.
 */
export function SectionHead({
  eyebrow,
  title,
  lede,
  invert = false,
  align = "start",
  as: Heading = "h2",
  action,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: string;
  invert?: boolean;
  align?: "start" | "center";
  as?: "h1" | "h2" | "h3";
  /** Sits opposite the head on wide viewports; wraps beneath on narrow. */
  action?: ReactNode;
  className?: string;
}) {
  const centred = align === "center";

  return (
    <div
      className={`flex flex-col gap-lg ${
        action ? "md:flex-row md:items-end md:justify-between" : ""
      } ${className}`}
    >
      <div className={`max-w-[46ch] ${centred ? "mx-auto text-center" : ""}`}>
        {eyebrow ? (
          <p
            className={`mb-md font-outlier text-xs font-medium uppercase tracking-[0.16em] ${
              invert ? "text-accent-lift" : "text-accent-deep"
            }`}
          >
            {eyebrow}
          </p>
        ) : null}

        <Heading
          className={`text-balance text-2xl opsz-display-s md:text-3xl ${
            invert ? "!text-on-ground" : ""
          }`}
        >
          {title}
        </Heading>

        {lede ? (
          <p
            className={`mt-lg text-pretty text-md leading-relaxed ${
              invert ? "text-on-ground-2" : "text-ink-2"
            }`}
          >
            {lede}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0 md:pb-2xs">{action}</div> : null}
    </div>
  );
}
