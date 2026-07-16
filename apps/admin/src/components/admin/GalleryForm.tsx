"use client";

import { useActionState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { apiFetch, mediaUrl } from "@/lib/api";
import { Field, INPUT_CLASS } from "./formStyles";

export type GalleryValues = {
  id?: string;
  imageUrl: string;
  caption: string | null;
  category: string | null;
  displayOrder: number;
};

type FormState = { error?: string } | undefined;

export function GalleryForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: GalleryValues;
  submitLabel: string;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      try {
        const path = initialValues?.id
          ? `/api/admin/gallery/${initialValues.id}`
          : "/api/admin/gallery";
        await apiFetch(path, {
          method: initialValues?.id ? "PUT" : "POST",
          body: formData,
        });
        router.push("/gallery");
        router.refresh();
        return undefined;
      } catch (err) {
        return { error: err instanceof Error ? err.message : "Save failed" };
      }
    },
    undefined
  );

  const preview = mediaUrl(initialValues?.imageUrl);

  return (
    <form action={formAction} className="mt-8 max-w-2xl space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Caption" htmlFor="caption">
          <input
            id="caption"
            name="caption"
            defaultValue={initialValues?.caption ?? ""}
            className={INPUT_CLASS}
          />
        </Field>
        <Field label="Category" htmlFor="category" hint="e.g. Office, Team, Events">
          <input
            id="category"
            name="category"
            defaultValue={initialValues?.category ?? ""}
            className={INPUT_CLASS}
          />
        </Field>
      </div>
      <Field label="Display order" htmlFor="displayOrder">
        <input
          id="displayOrder"
          name="displayOrder"
          type="number"
          defaultValue={initialValues?.displayOrder ?? 0}
          className={INPUT_CLASS}
        />
      </Field>
      {preview ? (
        <div className="relative aspect-[4/3] max-w-sm overflow-hidden rounded-sm border border-line">
          <Image src={preview} alt="" fill className="object-cover" unoptimized />
        </div>
      ) : null}
      <Field
        label={initialValues ? "Replace image" : "Image"}
        htmlFor="image"
        hint={initialValues ? "Leave empty to keep the current image." : undefined}
      >
        <input
          id="image"
          name="image"
          type="file"
          accept="image/*"
          required={!initialValues}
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
