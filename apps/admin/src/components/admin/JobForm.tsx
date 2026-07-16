"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { Field, INPUT_CLASS } from "./formStyles";

export type JobValues = {
  id?: string;
  slug: string;
  title: string;
  type: string;
  location: string;
  summary: string;
  description: string | null;
  active: boolean;
};

type FormState = { error?: string } | undefined;

export function JobForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: JobValues;
  submitLabel: string;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      try {
        const payload = {
          slug: formData.get("slug"),
          title: formData.get("title"),
          type: formData.get("type"),
          location: formData.get("location"),
          summary: formData.get("summary"),
          description: formData.get("description"),
          active: formData.get("active") === "on",
        };
        const path = initialValues?.id
          ? `/api/admin/jobs/${initialValues.id}`
          : "/api/admin/jobs";
        await apiFetch(path, {
          method: initialValues?.id ? "PUT" : "POST",
          body: JSON.stringify(payload),
        });
        router.push("/careers");
        router.refresh();
        return undefined;
      } catch (err) {
        return { error: err instanceof Error ? err.message : "Save failed" };
      }
    },
    undefined
  );

  return (
    <form action={formAction} className="mt-8 max-w-2xl space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Title" htmlFor="title">
          <input id="title" name="title" required defaultValue={initialValues?.title} className={INPUT_CLASS} />
        </Field>
        <Field label="Slug" htmlFor="slug">
          <input
            id="slug"
            name="slug"
            required
            pattern="[a-z0-9-]+"
            defaultValue={initialValues?.slug}
            className={INPUT_CLASS}
          />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Type" htmlFor="type">
          <input id="type" name="type" required defaultValue={initialValues?.type ?? "Full-time"} className={INPUT_CLASS} />
        </Field>
        <Field label="Location" htmlFor="location">
          <input
            id="location"
            name="location"
            required
            defaultValue={initialValues?.location ?? "Delhi"}
            className={INPUT_CLASS}
          />
        </Field>
      </div>
      <Field label="Summary" htmlFor="summary">
        <textarea
          id="summary"
          name="summary"
          required
          rows={3}
          defaultValue={initialValues?.summary}
          className={INPUT_CLASS}
        />
      </Field>
      <Field label="Full description (optional)" htmlFor="description">
        <textarea
          id="description"
          name="description"
          rows={6}
          defaultValue={initialValues?.description ?? ""}
          className={INPUT_CLASS}
        />
      </Field>
      <label className="flex items-center gap-2 text-sm text-ink">
        <input
          type="checkbox"
          name="active"
          defaultChecked={initialValues?.active ?? true}
          className="rounded-sm"
        />
        Active (shown on public Careers page)
      </label>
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
