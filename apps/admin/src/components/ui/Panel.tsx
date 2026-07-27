import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

/**
 * A lifted working surface on the recessed canvas.
 *
 * The admin is the one place a bordered container is correct — a dashboard needs
 * discrete regions in a way an editorial page does not. The rule that still
 * holds is no nesting: a Panel never contains another Panel, and the things
 * inside it are separated by hairlines.
 */
export function Panel({
  children,
  className = "",
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <section
      className={`rounded-card border border-rule bg-paper-3 ${padded ? "p-lg" : ""} ${className}`}
    >
      {children}
    </section>
  );
}

export function PanelHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-md border-b border-rule px-lg py-md">
      <div className="min-w-0">
        <h2 className="text-base opsz-display-s">{title}</h2>
        {description ? (
          <p className="mt-2xs max-w-[68ch] text-pretty text-xs text-ink-3">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/**
 * What a list shows when it has no rows.
 *
 * Distinct from the loading skeleton on purpose: "nothing here yet" and "still
 * fetching" look identical in most admin panels, and confusing the two is how
 * people end up re-entering content they already saved.
 */
export function EmptyState({
  icon = "document",
  title,
  description,
  action,
}: {
  icon?: IconName;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-lg py-3xl text-center">
      <span className="grid h-12 w-12 place-items-center rounded-card border border-rule bg-paper-2 text-ink-3">
        <Icon name={icon} size={22} />
      </span>
      <p className="mt-md text-base text-ink opsz-display-s">{title}</p>
      {description ? (
        <p className="mt-2xs max-w-[46ch] text-pretty text-sm text-ink-3">{description}</p>
      ) : null}
      {action ? <div className="mt-lg">{action}</div> : null}
    </div>
  );
}

/** Inline error surface for a failed fetch, with the retry the user needs. */
export function ErrorState({
  message,
  onRetry,
  retryLabel = "Try again",
}: {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center px-lg py-3xl text-center"
    >
      <span className="grid h-12 w-12 place-items-center rounded-card border border-danger/30 bg-danger-soft text-danger">
        <Icon name="alert-triangle" size={22} />
      </span>
      <p className="mt-md text-base text-ink opsz-display-s">Couldn&rsquo;t load this</p>
      <p className="mt-2xs max-w-[52ch] text-pretty text-sm text-ink-3">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-lg inline-flex min-h-9 items-center gap-2xs rounded-card border border-rule-strong px-md text-sm font-medium text-ink transition-colors duration-[120ms] ease-out hover:border-ink-3 hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <Icon name="arrow-right" size={15} />
          {retryLabel}
        </button>
      ) : null}
    </div>
  );
}

/** Loading placeholder. Shaped like the content it replaces, not a spinner. */
export function Skeleton({
  className = "",
  rows,
}: {
  className?: string;
  /** Renders a stack of row-shaped bars — for tables and lists. */
  rows?: number;
}) {
  if (rows) {
    return (
      <div className="grid gap-px bg-rule" aria-hidden="true">
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="flex items-center gap-md bg-paper-3 px-lg py-md">
            <span
              className="skeleton h-3"
              style={{ width: `${28 + ((index * 13) % 26)}%` }}
            />
            <span className="skeleton h-3 w-[18%]" />
            <span className="skeleton ml-auto h-3 w-[8%]" />
          </div>
        ))}
      </div>
    );
  }
  return <span className={`skeleton block ${className}`} aria-hidden="true" />;
}

/** A small status chip. Uses tone, not emoji, to carry meaning. */
export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "success" | "warn" | "danger" | "accent";
}) {
  const tones = {
    neutral: "border-rule bg-paper-2 text-ink-3",
    success: "border-success/25 bg-success-soft text-success",
    warn: "border-warn/25 bg-warn-soft text-warn",
    danger: "border-danger/25 bg-danger-soft text-danger",
    accent: "border-accent/25 bg-accent-soft text-accent-deep",
  };
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-card border px-xs py-[2px] font-outlier text-xs tracking-[0.06em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
