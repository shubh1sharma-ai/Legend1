import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon } from "./Icon";

/**
 * The site's CTA voice — see design.md § CTA voice.
 *
 * Three registers, and the typographic one should outnumber the other two. A
 * Specimen page that fills every call to action reads as a SaaS landing page;
 * the filled button is reserved for the single primary action in a fold.
 *
 * `whitespace-nowrap` is not cosmetic: a CTA that wraps to two lines is a
 * mobile-responsiveness failure (Hallmark gate 49), and these labels are
 * CMS-editable, so the guard has to live in the component.
 */

const BASE =
  "inline-flex items-center justify-center gap-xs whitespace-nowrap font-medium " +
  "transition-[background-color,color,border-color,transform] duration-[120ms] ease-out " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus " +
  "disabled:pointer-events-none disabled:opacity-55";

const VARIANTS = {
  primary:
    "rounded-card bg-accent px-lg py-sm text-sm text-accent-ink " +
    "hover:bg-accent-hover active:translate-y-px",
  secondary:
    "rounded-card border border-rule-strong px-lg py-sm text-sm text-ink " +
    "hover:border-ink hover:bg-paper-3 active:translate-y-px",
  /** On `--color-ground`. The mid teal fails AA on dark, so the fill inverts. */
  inverse:
    "rounded-card bg-on-ground px-lg py-sm text-sm text-ground " +
    "hover:bg-accent-lift active:translate-y-px",
} as const;

/** Minimum 44px hit target below the typography breakpoint. */
const TOUCH = "min-h-[44px] sm:min-h-0";

export function Action({
  children,
  href,
  variant = "primary",
  icon = "arrow-right",
  external = false,
  className = "",
  ...rest
}: {
  children: ReactNode;
  href?: string;
  variant?: keyof typeof VARIANTS;
  icon?: "arrow-right" | "arrow-up-right" | null;
  external?: boolean;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">) {
  const content = (
    <>
      {children}
      {icon ? <Icon name={icon} size={16} /> : null}
    </>
  );
  const cls = `${BASE} ${TOUCH} ${VARIANTS[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a href={href} className={cls} target="_blank" rel="noreferrer noopener">
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }

  return (
    <button className={cls} {...rest}>
      {content}
    </button>
  );
}

/**
 * The tertiary register, and the Specimen family's default: a word, an arrow,
 * and a 1px underline that thickens on hover. No box, no fill.
 *
 * The arrow nudges rather than the whole link moving, so a column of these does
 * not jitter as the pointer travels down it.
 */
export function TextAction({
  children,
  href,
  external = false,
  invert = false,
  className = "",
}: {
  children: ReactNode;
  href: string;
  external?: boolean;
  invert?: boolean;
  className?: string;
}) {
  const cls =
    "group inline-flex items-center gap-2xs whitespace-nowrap text-sm font-medium " +
    "underline decoration-1 underline-offset-[0.35em] " +
    "transition-colors duration-[120ms] ease-out " +
    "hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 " +
    "focus-visible:outline-focus " +
    (invert
      ? "text-on-ground decoration-on-ground-rule hover:text-accent-lift "
      : "text-ink decoration-rule-strong hover:text-accent-deep ") +
    className;

  const content = (
    <>
      {children}
      <Icon
        name={external ? "arrow-up-right" : "arrow-right"}
        size={15}
        className="transition-transform duration-[120ms] ease-out group-hover:translate-x-[3px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
      />
    </>
  );

  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noreferrer noopener">
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
