import type { ReactNode } from "react";

/**
 * Form field styling for the public site.
 *
 * Inputs are ruled underneath rather than boxed. A boxed input inside the
 * enquiry panel would be another card-in-card, and on an editorial page a
 * bottom-ruled field reads like a form on paper — which is what it is.
 *
 * The invalid state is keyed off `[aria-invalid="true"]` rather than `:invalid`,
 * so a required field is not painted red before the user has typed in it.
 */
export const FIELD_CLASS =
  "w-full appearance-none rounded-none border-0 border-b border-rule-strong bg-transparent " +
  "px-0 py-sm text-base text-ink placeholder:text-ink-3 " +
  "transition-[border-color,box-shadow] duration-[120ms] ease-out " +
  "hover:border-ink-3 " +
  "focus:border-accent focus:outline-none focus:shadow-[0_1px_0_0_var(--color-accent)] " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus " +
  "disabled:cursor-not-allowed disabled:opacity-55 " +
  "aria-[invalid=true]:border-danger aria-[invalid=true]:shadow-[0_1px_0_0_var(--color-danger)]";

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
  htmlFor: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="block font-outlier text-xs uppercase tracking-[0.14em] text-ink-3"
      >
        {label}
        {required ? (
          <span className="ml-2xs text-accent-deep" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      <div className="mt-2xs">{children}</div>

      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="mt-xs text-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${htmlFor}-hint`} className="mt-xs text-sm text-ink-3">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
