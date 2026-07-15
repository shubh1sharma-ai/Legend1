"use client";

import { useActionState } from "react";
import Image from "next/image";
import type { InsightFormState } from "@/app/admin/(dashboard)/insights/actions";

const INPUT_CLASS =
  "w-full rounded-sm border border-line px-3 py-2 text-sm text-ink focus:border-brass-500 focus:outline-none";

export type InsightFormValues = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string;
  coverImageUrl: string | null;
  published: boolean;
};

export function InsightForm({
  action,
  initialValues,
  submitLabel,
}: {
  action: (
    state: InsightFormState,
    formData: FormData
  ) => Promise<InsightFormState>;
  initialValues?: InsightFormValues;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="mt-8 max-w-2xl space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Title" htmlFor="title">
          <input
            id="title"
            name="title"
            required
            defaultValue={initialValues?.title}
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Slug (used in URL)" htmlFor="slug">
          <input
            id="slug"
            name="slug"
            required
            pattern="[a-z0-9-]+"
            title="Lowercase letters, numbers, and hyphens only"
            defaultValue={initialValues?.slug}
            className={INPUT_CLASS}
          />
        </Field>
      </div>

      <Field label="Category" htmlFor="category">
        <input
          id="category"
          name="category"
          required
          defaultValue={initialValues?.category}
          className={INPUT_CLASS}
        />
      </Field>

      <Field label="Summary" htmlFor="summary">
        <textarea
          id="summary"
          name="summary"
          rows={2}
          required
          defaultValue={initialValues?.summary}
          className={INPUT_CLASS}
        />
      </Field>

      <Field label="Body (separate paragraphs with a blank line)" htmlFor="body">
        <textarea
          id="body"
          name="body"
          rows={12}
          required
          defaultValue={initialValues?.body}
          className={INPUT_CLASS}
        />
      </Field>

      <Field label="Cover image" htmlFor="cover">
        {initialValues?.coverImageUrl ? (
          <div className="mb-2 flex items-center gap-3">
            <Image
              src={initialValues.coverImageUrl}
              alt=""
              width={96}
              height={56}
              className="h-14 w-24 rounded-sm object-cover"
            />
            <span className="text-xs text-ink/50">Current cover</span>
          </div>
        ) : null}
        <input
          id="cover"
          name="cover"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="block w-full text-sm text-ink/70"
        />
      </Field>

      <div className="flex items-center gap-2">
        <input
          id="published"
          name="published"
          type="checkbox"
          defaultChecked={initialValues?.published}
          className="h-4 w-4 rounded border-line text-brass-500 focus:ring-brass-500"
        />
        <label htmlFor="published" className="text-sm font-medium text-ink/80">
          Published (visible on the public site)
        </label>
      </div>

      {state?.error ? (
        <p className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-sm bg-brass-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brass-400 disabled:opacity-60"
      >
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-ink/80">
        {label}
      </label>
      <div className="mt-1">{children}</div>
    </div>
  );
}
