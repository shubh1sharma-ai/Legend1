import type { ReactNode } from "react";
import { Icon } from "./Icon";

/**
 * Admin form controls.
 *
 * Boxed here rather than bottom-ruled like the public site: in a dense CMS form
 * the box is what tells you where the editable region ends, and these forms have
 * far more fields than the public enquiry form does.
 *
 * The invalid style keys off `[aria-invalid="true"]` rather than `:invalid`, so
 * required fields are not painted red before the user has typed anything.
 */
export const INPUT_CLASS =
  "w-full rounded-input border border-rule-strong bg-paper-3 px-sm py-xs text-sm text-ink " +
  "transition-[border-color,box-shadow] duration-[120ms] ease-out " +
  "placeholder:text-ink-3 " +
  "hover:border-ink-3 " +
  "focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 " +
  "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus " +
  "disabled:cursor-not-allowed disabled:bg-paper-2 disabled:opacity-60 " +
  "aria-[invalid=true]:border-danger aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-danger/15";

/** Min height for a comfortable touch target on the mobile admin. */
export const INPUT_SIZED = `${INPUT_CLASS} min-h-9`;

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required = false,
  children,
  className = "",
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const describedBy = error ? `${htmlFor}-error` : hint ? `${htmlFor}-hint` : undefined;

  return (
    <div className={className} data-described-by={describedBy}>
      <label
        htmlFor={htmlFor}
        className="mb-2xs block text-xs font-medium tracking-[0.01em] text-ink"
      >
        {label}
        {required ? (
          <span className="ml-2xs text-accent-deep" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      {children}

      {error ? (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="mt-2xs flex items-center gap-2xs text-xs text-danger"
        >
          <Icon name="alert-triangle" size={13} />
          {error}
        </p>
      ) : hint ? (
        <p id={`${htmlFor}-hint`} className="mt-2xs text-xs text-ink-3">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** Native select with a drawn chevron — the platform arrow does not match. */
export function Select({
  children,
  className = "",
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        className={`${INPUT_SIZED} appearance-none pr-xl ${className}`}
        {...rest}
      >
        {children}
      </select>
      <Icon
        name="chevron-down"
        size={15}
        className="pointer-events-none absolute right-sm top-1/2 -translate-y-1/2 text-ink-3"
      />
    </div>
  );
}

/**
 * A grouped set of fields inside a form, separated by a rule.
 *
 * The previous forms were one flat column of inputs, which made a nine-field
 * person form read as an undifferentiated stack. Grouping is the cheapest way to
 * make a long form scannable.
 */
export function FieldSet({
  legend,
  description,
  children,
  className = "",
}: {
  legend: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={`border-t border-rule pt-lg ${className}`}>
      <legend className="sr-only">{legend}</legend>
      <div className="grid gap-lg md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-2xl">
        <div>
          <p className="text-sm font-medium text-ink">{legend}</p>
          {description ? (
            <p className="mt-2xs text-pretty text-xs text-ink-3">{description}</p>
          ) : null}
        </div>
        <div className="grid gap-lg">{children}</div>
      </div>
    </fieldset>
  );
}

/**
 * Sticky action bar at the foot of a form.
 *
 * On long forms the save button used to sit below the fold, so the user had to
 * scroll to the bottom to find out whether anything had gone wrong. Pinning it
 * keeps save, cancel, and the error message in view the whole time.
 */
export function FormActions({
  children,
  error,
}: {
  children: ReactNode;
  error?: string | null;
}) {
  return (
    <div className="sticky bottom-0 z-raised -mx-lg mt-lg border-t border-rule bg-paper-3/95 px-lg py-md backdrop-blur-sm">
      {error ? (
        <p
          role="alert"
          className="mb-sm flex items-start gap-2xs rounded-card border border-danger/25 bg-danger-soft px-sm py-xs text-xs text-danger"
        >
          <span className="mt-[1px] shrink-0">
            <Icon name="alert-triangle" size={13} />
          </span>
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-sm">{children}</div>
    </div>
  );
}
