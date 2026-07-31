"use client";

import { ImageField } from "@/components/admin/ImageField";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field, FieldSet, FormActions, INPUT_SIZED } from "@/components/ui/Field";
import { useAdminForm } from "@/lib/useAdminForm";

export type ClientValues = {
  id?: string;
  name: string;
  sector: string | null;
  description: string | null;
  websiteUrl?: string | null;
  logoUrl?: string | null;
  displayOrder?: number;
};

export function ClientForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: ClientValues;
  submitLabel: string;
}) {
  const { action, error, buttonState, pending, cancelHref } = useAdminForm({
    resource: "clients",
    id: initialValues?.id,
    asFormData: true,
  });

  return (
    <form action={action} className="grid gap-xl rounded-card border border-rule bg-paper-3 p-lg">
      <FieldSet
        legend="Client"
        description="Only list clients you have permission to name publicly."
        className="border-t-0 pt-0"
      >
        <Field label="Name" htmlFor="name" required>
          <input
            id="name"
            name="name"
            required
            defaultValue={initialValues?.name}
            className={INPUT_SIZED}
          />
        </Field>

        <div className="grid gap-lg sm:grid-cols-2">
          <Field label="Sector" htmlFor="sector" hint="e.g. Financial Services.">
            <input
              id="sector"
              name="sector"
              defaultValue={initialValues?.sector ?? ""}
              className={INPUT_SIZED}
            />
          </Field>

          <Field label="Website" htmlFor="websiteUrl" hint="Include https://">
            <input
              id="websiteUrl"
              name="websiteUrl"
              type="url"
              placeholder="https://"
              defaultValue={initialValues?.websiteUrl ?? ""}
              className={INPUT_SIZED}
            />
          </Field>
        </div>

        <Field label="Description" htmlFor="description">
          <textarea
            id="description"
            name="description"
            rows={3}
            defaultValue={initialValues?.description ?? ""}
            className={`${INPUT_SIZED} resize-y`}
          />
        </Field>

        <Field
          label="Display order"
          htmlFor="displayOrder"
          hint="Lower numbers appear first in the logo wall."
        >
          <input
            id="displayOrder"
            name="displayOrder"
            type="number"
            defaultValue={initialValues?.displayOrder ?? 0}
            className={INPUT_SIZED}
          />
        </Field>
      </FieldSet>

      <FieldSet
        legend="Logo"
        description="Shown monochrome until hover, so a transparent PNG or SVG reads best. Without a logo the client's name is set in the display face instead."
      >
        <ImageField
          name="logo"
          currentUrl={initialValues?.logoUrl}
          aspect="16 / 9"
          previewWidth="w-40"
          removeHint="The client's name will be set in the display face instead."
        />
      </FieldSet>

      <FormActions error={error}>
        <Button type="submit" state={buttonState}>
          {submitLabel}
        </Button>
        <ButtonLink href={cancelHref} variant="secondary">
          Cancel
        </ButtonLink>
        {pending ? (
          <span className="text-xs text-ink-3" aria-live="polite">
            Saving…
          </span>
        ) : null}
      </FormActions>
    </form>
  );
}
