"use client";

import { useActionState, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, FieldSet, FormActions, INPUT_SIZED } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { apiFetch } from "@/lib/api";

export type HomepageValues = {
  heroTagline: string;
  heroSubheading: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaHref: string;
  heroSecondaryCtaLabel: string;
  heroSecondaryCtaHref: string;
  differentiators: Array<{ title: string; body: string }>;
};

type FormState = { error?: string; ok?: boolean } | undefined;

/**
 * Homepage copy. Saves in place rather than redirecting, so it does not use
 * `useAdminForm` — there is nowhere to go afterwards.
 *
 * The headline counter is functional, not decorative: the public hero picks its
 * type size from the rendered length (≤50 chars gets the full display size,
 * 51–90 steps down, past 90 steps down again). Without the counter an editor has
 * no way to know why their headline suddenly rendered smaller.
 */
export function HomepageForm({ initialValues }: { initialValues: HomepageValues }) {
  const [diffText, setDiffText] = useState(
    initialValues.differentiators.map((item) => `${item.title}|${item.body}`).join("\n\n")
  );
  const [tagline, setTagline] = useState(initialValues.heroTagline);
  const [dirty, setDirty] = useState(false);

  const [state, formAction, pending] = useActionState(
    async (_previous: FormState, formData: FormData): Promise<FormState> => {
      try {
        const differentiators = diffText
          .split(/\n\s*\n/)
          .map((block) => block.trim())
          .filter(Boolean)
          .map((block) => {
            const [title, ...rest] = block.split("|");
            return { title: title.trim(), body: rest.join("|").trim() };
          })
          .filter((item) => item.title && item.body);

        await apiFetch("/api/admin/homepage", {
          method: "PUT",
          body: JSON.stringify({
            heroTagline: formData.get("heroTagline"),
            heroSubheading: formData.get("heroSubheading"),
            heroPrimaryCtaLabel: formData.get("heroPrimaryCtaLabel"),
            heroPrimaryCtaHref: formData.get("heroPrimaryCtaHref"),
            heroSecondaryCtaLabel: formData.get("heroSecondaryCtaLabel"),
            heroSecondaryCtaHref: formData.get("heroSecondaryCtaHref"),
            differentiators,
          }),
        });
        return { ok: true };
      } catch (cause) {
        return {
          error: cause instanceof Error ? cause.message : "Could not save. Please try again.",
        };
      }
    },
    undefined
  );

  // A successful save clears `dirty`; any field change afterwards sets it again,
  // so the button falls back to "Save changes" instead of being stuck on "Saved".
  useEffect(() => {
    if (state?.ok) {
      setDirty(false);
    }
  }, [state]);

  const saved = state?.ok && !dirty;

  const size =
    tagline.length <= 50
      ? { label: "Full display size", tone: "text-success" as const }
      : tagline.length <= 90
        ? { label: "Steps down one size", tone: "text-warn" as const }
        : { label: "Steps down two sizes — consider shortening", tone: "text-danger" as const };

  return (
    <form
      action={formAction}
      onChange={() => setDirty(true)}
      className="grid gap-xl rounded-card border border-rule bg-paper-3 p-lg"
    >
      <FieldSet legend="Hero" className="border-t-0 pt-0">
        <Field
          label="Headline"
          htmlFor="heroTagline"
          required
          hint="Shown at the top of the homepage in the display face."
        >
          <input
            id="heroTagline"
            name="heroTagline"
            required
            value={tagline}
            onChange={(event) => setTagline(event.target.value)}
            className={INPUT_SIZED}
          />
          <p className="mt-2xs flex items-center gap-2xs text-xs">
            <span className="tnum text-ink-3">{tagline.length} characters</span>
            <span className="text-rule-strong">·</span>
            <span className={size.tone}>{size.label}</span>
          </p>
        </Field>

        <Field label="Subheading" htmlFor="heroSubheading" required>
          <textarea
            id="heroSubheading"
            name="heroSubheading"
            rows={3}
            required
            defaultValue={initialValues.heroSubheading}
            className={`${INPUT_SIZED} resize-y`}
          />
        </Field>
      </FieldSet>

      <FieldSet
        legend="Calls to action"
        description="Two buttons under the headline. Paths are relative and must not include the /en or /hi prefix — the site adds it."
      >
        <div className="grid gap-lg sm:grid-cols-2">
          <Field label="Primary label" htmlFor="heroPrimaryCtaLabel" required>
            <input
              id="heroPrimaryCtaLabel"
              name="heroPrimaryCtaLabel"
              required
              defaultValue={initialValues.heroPrimaryCtaLabel}
              className={INPUT_SIZED}
            />
          </Field>
          <Field label="Primary link" htmlFor="heroPrimaryCtaHref" required>
            <input
              id="heroPrimaryCtaHref"
              name="heroPrimaryCtaHref"
              required
              placeholder="/practice-areas"
              defaultValue={initialValues.heroPrimaryCtaHref}
              className={`${INPUT_SIZED} font-outlier`}
            />
          </Field>
        </div>

        <div className="grid gap-lg sm:grid-cols-2">
          <Field label="Secondary label" htmlFor="heroSecondaryCtaLabel" required>
            <input
              id="heroSecondaryCtaLabel"
              name="heroSecondaryCtaLabel"
              required
              defaultValue={initialValues.heroSecondaryCtaLabel}
              className={INPUT_SIZED}
            />
          </Field>
          <Field label="Secondary link" htmlFor="heroSecondaryCtaHref" required>
            <input
              id="heroSecondaryCtaHref"
              name="heroSecondaryCtaHref"
              required
              placeholder="/contact"
              defaultValue={initialValues.heroSecondaryCtaHref}
              className={`${INPUT_SIZED} font-outlier`}
            />
          </Field>
        </div>
      </FieldSet>

      <FieldSet
        legend="How we work"
        description="The three points in the dark band below the practice list."
      >
        <Field
          label="Points"
          htmlFor="differentiators"
          hint="One per block, separated by a blank line. Put a | between the heading and its paragraph."
        >
          <textarea
            id="differentiators"
            name="differentiators"
            rows={10}
            value={diffText}
            onChange={(event) => setDiffText(event.target.value)}
            className={`${INPUT_SIZED} resize-y font-outlier text-xs leading-relaxed`}
          />
        </Field>
      </FieldSet>

      <FormActions error={state?.error}>
        <Button type="submit" state={pending ? "loading" : saved ? "success" : "idle"}>
          {saved && !pending ? "Saved" : "Save changes"}
        </Button>
        {saved && !pending ? (
          <span
            className="flex items-center gap-2xs text-xs text-success"
            role="status"
            aria-live="polite"
          >
            <Icon name="check" size={14} />
            Live on the homepage.
          </span>
        ) : null}
      </FormActions>
    </form>
  );
}
