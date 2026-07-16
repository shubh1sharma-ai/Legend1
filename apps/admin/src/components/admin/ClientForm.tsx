"use client";

import { useActionState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { apiFetch, mediaUrl } from "@/lib/api";
import { Field, INPUT_CLASS } from "./formStyles";

export type ClientValues = {
  id?: string;
  name: string;
  logoUrl: string;
  websiteUrl: string | null;
  sector: string | null;
  description: string | null;
  displayOrder: number;
};

type FormState = { error?: string } | undefined;

export function ClientForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: ClientValues;
  submitLabel: string;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      try {
        const path = initialValues?.id
          ? `/api/admin/clients/${initialValues.id}`
          : "/api/admin/clients";
        await apiFetch(path, {
          method: initialValues?.id ? "PUT" : "POST",
          body: formData,
        });
        router.push("/clients");
        router.refresh();
        return undefined;
      } catch (err) {
        return { error: err instanceof Error ? err.message : "Save failed" };
      }
    },
    undefined
  );

  const logo = mediaUrl(initialValues?.logoUrl);

  return (
    <form action={formAction} className="mt-8 max-w-2xl space-y-6">
      <Field label="Client name" htmlFor="name">
        <input id="name" name="name" required defaultValue={initialValues?.name} className={INPUT_CLASS} />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Sector" htmlFor="sector">
          <input id="sector" name="sector" defaultValue={initialValues?.sector ?? ""} className={INPUT_CLASS} />
        </Field>
        <Field label="Website URL" htmlFor="websiteUrl">
          <input
            id="websiteUrl"
            name="websiteUrl"
            defaultValue={initialValues?.websiteUrl ?? ""}
            className={INPUT_CLASS}
          />
        </Field>
      </div>
      <Field label="Description (optional)" htmlFor="description">
        <textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={initialValues?.description ?? ""}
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
      {logo ? (
        <div>
          <p className="mb-2 text-sm font-medium text-navy-950">Current logo</p>
          <Image src={logo} alt="" width={160} height={80} className="h-16 w-auto object-contain" unoptimized />
        </div>
      ) : null}
      <Field
        label={initialValues ? "Replace logo" : "Logo"}
        htmlFor="logo"
        hint={initialValues ? "Leave empty to keep the current logo." : "Required for new clients."}
      >
        <input
          id="logo"
          name="logo"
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
