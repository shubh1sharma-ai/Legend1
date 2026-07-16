"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { Field, INPUT_CLASS } from "./formStyles";

export type MetricValues = {
  id: string;
  key: string;
  label: string;
  value: string;
  displayOrder: number;
};

type FormState = { error?: string } | undefined;

export function MetricForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: MetricValues;
  submitLabel: string;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      try {
        const payload = {
          key: formData.get("key"),
          label: formData.get("label"),
          value: formData.get("value"),
          displayOrder: Number(formData.get("displayOrder") ?? 0),
        };
        const path = initialValues
          ? `/api/admin/metrics/${initialValues.id}`
          : "/api/admin/metrics";
        await apiFetch(path, {
          method: initialValues ? "PUT" : "POST",
          body: JSON.stringify(payload),
        });
        router.push("/metrics");
        router.refresh();
        return undefined;
      } catch (err) {
        return { error: err instanceof Error ? err.message : "Save failed" };
      }
    },
    undefined
  );

  return (
    <form action={formAction} className="mt-8 max-w-xl space-y-6">
      <Field label="Key (unique)" htmlFor="key" hint="e.g. years, practice-areas">
        <input id="key" name="key" required defaultValue={initialValues?.key} className={INPUT_CLASS} />
      </Field>
      <Field label="Label" htmlFor="label">
        <input id="label" name="label" required defaultValue={initialValues?.label} className={INPUT_CLASS} />
      </Field>
      <Field label="Value" htmlFor="value" hint="Shown as the big number, e.g. 13+">
        <input id="value" name="value" required defaultValue={initialValues?.value} className={INPUT_CLASS} />
      </Field>
      <Field label="Display order" htmlFor="displayOrder">
        <input
          id="displayOrder"
          name="displayOrder"
          type="number"
          defaultValue={initialValues?.displayOrder ?? 0}
          className={INPUT_CLASS}
        />
      </Field>
      {state?.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-sm bg-brass-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brass-400 disabled:opacity-60"
      >
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
