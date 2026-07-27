"use client";

import { useId } from "react";

/**
 * A boolean, drawn as a switch.
 *
 * Built on a real `<input type="checkbox">` rather than a div with a click
 * handler, so it participates in the form submission the same way the previous
 * plain checkbox did (`formData.get("published")` still works), and keyboard
 * behaviour, `:checked`, and the accessibility tree all come for free.
 *
 * The visible track is a sibling driven by `peer-checked`; the input itself is
 * transparent and stretched over the whole control so the real hit target is the
 * full row, not just the 36px track.
 */
export function Switch({
  name,
  label,
  description,
  defaultChecked = false,
  disabled = false,
}: {
  name: string;
  label: string;
  description?: string;
  defaultChecked?: boolean;
  disabled?: boolean;
}) {
  const id = useId();

  return (
    <div className="relative flex items-start gap-md">
      <input
        id={id}
        name={name}
        type="checkbox"
        defaultChecked={defaultChecked}
        disabled={disabled}
        aria-describedby={description ? `${id}-description` : undefined}
        className="peer absolute inset-0 z-raised h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
      />

      {/* `peer-checked:` compiles to `.peer:checked ~ &`, which only matches
          siblings — so the knob's transform is addressed through the track with
          a stacked child variant rather than placed on the knob itself. */}
      <span
        aria-hidden="true"
        className="mt-3xs inline-flex h-5 w-9 shrink-0 items-center rounded-pill border border-rule-strong bg-paper-2 p-[2px] transition-colors duration-[120ms] ease-out peer-checked:border-accent peer-checked:bg-accent peer-checked:[&>span]:translate-x-4 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus peer-disabled:opacity-55"
      >
        <span className="h-[14px] w-[14px] rounded-pill bg-paper-3 shadow-whisper transition-transform duration-[120ms] ease-out motion-reduce:transition-none" />
      </span>

      <span className="min-w-0 peer-disabled:opacity-55">
        <label htmlFor={id} className="block cursor-pointer text-sm font-medium text-ink">
          {label}
        </label>
        {description ? (
          <span id={`${id}-description`} className="mt-3xs block text-xs text-ink-3">
            {description}
          </span>
        ) : null}
      </span>
    </div>
  );
}
