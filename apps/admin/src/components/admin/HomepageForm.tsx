"use client";

import { useActionState, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Field, INPUT_CLASS } from "./formStyles";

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

export function HomepageForm({ initialValues }: { initialValues: HomepageValues }) {
  const [diffText, setDiffText] = useState(
    initialValues.differentiators.map((d) => `${d.title}|${d.body}`).join("\n\n")
  );

  const [state, formAction, pending] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      try {
        const differentiators = diffText
          .split(/\n\s*\n/)
          .map((block) => block.trim())
          .filter(Boolean)
          .map((block) => {
            const [title, ...rest] = block.split("|");
            return { title: title.trim(), body: rest.join("|").trim() };
          })
          .filter((d) => d.title && d.body);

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
      } catch (err) {
        return { error: err instanceof Error ? err.message : "Save failed" };
      }
    },
    undefined
  );

  return (
    <form action={formAction} className="mt-8 max-w-2xl space-y-6">
      <Field label="Hero tagline" htmlFor="heroTagline">
        <input
          id="heroTagline"
          name="heroTagline"
          required
          defaultValue={initialValues.heroTagline}
          className={INPUT_CLASS}
        />
      </Field>
      <Field label="Hero subheading" htmlFor="heroSubheading">
        <textarea
          id="heroSubheading"
          name="heroSubheading"
          required
          rows={3}
          defaultValue={initialValues.heroSubheading}
          className={INPUT_CLASS}
        />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Primary CTA label" htmlFor="heroPrimaryCtaLabel">
          <input
            id="heroPrimaryCtaLabel"
            name="heroPrimaryCtaLabel"
            required
            defaultValue={initialValues.heroPrimaryCtaLabel}
            className={INPUT_CLASS}
          />
        </Field>
        <Field label="Primary CTA href" htmlFor="heroPrimaryCtaHref">
          <input
            id="heroPrimaryCtaHref"
            name="heroPrimaryCtaHref"
            required
            defaultValue={initialValues.heroPrimaryCtaHref}
            className={INPUT_CLASS}
          />
        </Field>
        <Field label="Secondary CTA label" htmlFor="heroSecondaryCtaLabel">
          <input
            id="heroSecondaryCtaLabel"
            name="heroSecondaryCtaLabel"
            required
            defaultValue={initialValues.heroSecondaryCtaLabel}
            className={INPUT_CLASS}
          />
        </Field>
        <Field label="Secondary CTA href" htmlFor="heroSecondaryCtaHref">
          <input
            id="heroSecondaryCtaHref"
            name="heroSecondaryCtaHref"
            required
            defaultValue={initialValues.heroSecondaryCtaHref}
            className={INPUT_CLASS}
          />
        </Field>
      </div>
      <Field
        label="Differentiators"
        hint="Separate items with a blank line. Format each as Title|Body"
      >
        <textarea
          value={diffText}
          onChange={(e) => setDiffText(e.target.value)}
          rows={10}
          className={INPUT_CLASS}
        />
      </Field>
      {state?.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      {state?.ok ? <p className="text-sm text-green-700">Saved.</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-sm bg-brass-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brass-400 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save homepage"}
      </button>
    </form>
  );
}
