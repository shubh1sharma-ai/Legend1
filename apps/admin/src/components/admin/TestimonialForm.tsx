"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { Field, INPUT_CLASS } from "./formStyles";

export type TestimonialValues = {
  id?: string;
  authorName: string;
  authorTitle: string | null;
  quote: string;
  rating: number | null;
  displayOrder: number;
};

type FormState = { error?: string } | undefined;

export function TestimonialForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: TestimonialValues;
  submitLabel: string;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      try {
        const path = initialValues?.id
          ? `/api/admin/testimonials/${initialValues.id}`
          : "/api/admin/testimonials";
        await apiFetch(path, {
          method: initialValues?.id ? "PUT" : "POST",
          body: formData,
        });
        router.push("/testimonials");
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
      <Field label="Author name" htmlFor="authorName">
        <input
          id="authorName"
          name="authorName"
          required
          defaultValue={initialValues?.authorName}
          className={INPUT_CLASS}
        />
      </Field>
      <Field label="Author title" htmlFor="authorTitle">
        <input
          id="authorTitle"
          name="authorTitle"
          defaultValue={initialValues?.authorTitle ?? ""}
          className={INPUT_CLASS}
        />
      </Field>
      <Field label="Quote" htmlFor="quote">
        <textarea
          id="quote"
          name="quote"
          required
          rows={5}
          defaultValue={initialValues?.quote}
          className={INPUT_CLASS}
        />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Rating (1–5, optional)" htmlFor="rating">
          <input
            id="rating"
            name="rating"
            type="number"
            min={1}
            max={5}
            defaultValue={initialValues?.rating ?? ""}
            className={INPUT_CLASS}
          />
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
      </div>
      <Field label="Photo (optional)" htmlFor="photo">
        <input id="photo" name="photo" type="file" accept="image/*" className={INPUT_CLASS} />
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
