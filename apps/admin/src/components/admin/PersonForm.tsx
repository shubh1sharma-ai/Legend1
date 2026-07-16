"use client";

import { useActionState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { apiFetch, mediaUrl } from "@/lib/api";

const INPUT_CLASS =
  "w-full rounded-sm border border-line px-3 py-2 text-sm text-ink focus:border-brass-500 focus:outline-none";

export type PersonFormValues = {
  id?: string;
  slug: string;
  name: string;
  title: string;
  group: "LEADERSHIP" | "ADVISORY_BOARD" | "TEAM";
  bio: string[];
  credentials: string[];
  photoUrl: string | null;
  displayOrder: number;
};

const groupLabels: Record<PersonFormValues["group"], string> = {
  LEADERSHIP: "Leadership",
  ADVISORY_BOARD: "Advisory Board",
  TEAM: "Team",
};

type FormState = { error?: string } | undefined;

export function PersonForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: PersonFormValues;
  submitLabel: string;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      try {
        const path = initialValues?.id
          ? `/api/admin/people/${initialValues.id}`
          : "/api/admin/people";
        await apiFetch(path, {
          method: initialValues?.id ? "PUT" : "POST",
          body: formData,
        });
        router.push("/people");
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
        <Field label="Full name" htmlFor="name">
          <input id="name" name="name" required defaultValue={initialValues?.name} className={INPUT_CLASS} />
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
      <Field label="Title / role" htmlFor="title">
        <input id="title" name="title" required defaultValue={initialValues?.title} className={INPUT_CLASS} />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Group" htmlFor="group">
          <select id="group" name="group" defaultValue={initialValues?.group ?? "TEAM"} className={INPUT_CLASS}>
            {Object.entries(groupLabels).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </Field>
        <Field label="Display order (lower = first)" htmlFor="displayOrder">
          <input
            id="displayOrder"
            name="displayOrder"
            type="number"
            defaultValue={initialValues?.displayOrder ?? 0}
            className={INPUT_CLASS}
          />
        </Field>
      </div>
      <Field label="Bio (one paragraph per line)" htmlFor="bio">
        <textarea id="bio" name="bio" rows={5} defaultValue={initialValues?.bio.join("\n")} className={INPUT_CLASS} />
      </Field>
      <Field label="Credentials (comma-separated)" htmlFor="credentials">
        <input
          id="credentials"
          name="credentials"
          defaultValue={initialValues?.credentials.join(", ")}
          className={INPUT_CLASS}
        />
      </Field>
      <Field label="Photo" htmlFor="photo">
        {initialValues?.photoUrl ? (
          <div className="mb-2 flex items-center gap-3">
            <Image
              src={mediaUrl(initialValues.photoUrl) ?? initialValues.photoUrl}
              alt=""
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover"
            />
            <span className="text-xs text-ink/50">Current photo</span>
          </div>
        ) : null}
        <input id="photo" name="photo" type="file" accept="image/png,image/jpeg,image/webp" className="block w-full text-sm text-ink/70" />
      </Field>
      {state?.error ? (
        <p className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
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
      <label htmlFor={htmlFor} className="block text-sm font-medium text-ink/80">{label}</label>
      <div className="mt-1">{children}</div>
    </div>
  );
}
