import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

/**
 * The admin's only button.
 *
 * Ships all eight states required by design.md § Microinteractions stance:
 * default · hover · focus-visible · active · disabled · loading · error ·
 * success. Loading and the two result states are driven by `state`, because in a
 * CMS the gap between "I clicked save" and "it saved" is the moment the user
 * most needs feedback, and the previous build showed nothing but a label swap.
 *
 * While loading the button is disabled and `aria-busy`, and the label is held in
 * place so the control does not resize under the pointer.
 */

const BASE =
  "relative inline-flex items-center justify-center gap-2xs whitespace-nowrap rounded-card " +
  "text-sm font-medium transition-[background-color,color,border-color,transform,opacity] " +
  "duration-[120ms] ease-out " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus " +
  "disabled:pointer-events-none disabled:opacity-55 " +
  "active:translate-y-px motion-reduce:active:translate-y-0";

const VARIANTS = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hover",
  secondary: "border border-rule-strong bg-paper-3 text-ink hover:border-ink-3 hover:bg-paper",
  ghost: "text-ink-2 hover:bg-paper-2 hover:text-ink",
  danger: "bg-danger text-accent-ink hover:brightness-110",
  "danger-quiet":
    "border border-transparent text-danger hover:border-danger/30 hover:bg-danger-soft",
} as const;

const SIZES = {
  sm: "min-h-8 px-sm py-2xs text-xs",
  md: "min-h-9 px-md py-xs",
  // Touch target floor for the mobile admin.
  lg: "min-h-11 px-lg py-sm",
} as const;

export type ButtonState = "idle" | "loading" | "success" | "error";

type CommonProps = {
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  icon?: IconName;
  iconAfter?: IconName;
  state?: ButtonState;
  className?: string;
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconAfter,
  state = "idle",
  className = "",
  disabled,
  ...rest
}: CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className">) {
  const loading = state === "loading";

  return (
    <button
      className={`${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {/* Label stays in flow but goes invisible while loading, so the button
          keeps its width and nothing under the pointer shifts. */}
      <span className={`inline-flex items-center gap-2xs ${loading ? "invisible" : ""}`}>
        {state === "success" ? (
          <Icon name="check" size={15} />
        ) : state === "error" ? (
          <Icon name="alert-triangle" size={15} />
        ) : icon ? (
          <Icon name={icon} size={15} />
        ) : null}
        {children}
        {iconAfter && state === "idle" ? <Icon name={iconAfter} size={15} /> : null}
      </span>

      {loading ? (
        <span className="absolute inset-0 grid place-items-center">
          <Spinner />
        </span>
      ) : null}
    </button>
  );
}

/** Same visual language, but a real link — for navigation, not submission. */
export function ButtonLink({
  children,
  href,
  variant = "primary",
  size = "md",
  icon,
  iconAfter,
  className = "",
}: CommonProps & { href: string }) {
  return (
    <Link
      href={href}
      className={`${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
    >
      {icon ? <Icon name={icon} size={15} /> : null}
      {children}
      {iconAfter ? <Icon name={iconAfter} size={15} /> : null}
    </Link>
  );
}

export function Spinner({ size = 15 }: { size?: number }) {
  return (
    <svg
      className="spinner"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" opacity="0.25" />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
