"use client";

import { ImageField } from "@/components/admin/ImageField";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field, FieldSet, FormActions, INPUT_SIZED } from "@/components/ui/Field";
import { useAdminForm } from "@/lib/useAdminForm";

export type GalleryValues = {
  id?: string;
  imageUrl: string;
  caption: string | null;
  category: string | null;
  displayOrder: number;
};

export function GalleryForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: GalleryValues;
  submitLabel: string;
}) {
  const { action, error, buttonState, pending, cancelHref } = useAdminForm({
    resource: "gallery",
    id: initialValues?.id,
    asFormData: true,
  });

  return (
    <form action={action} className="grid gap-xl rounded-card border border-rule bg-paper-3 p-lg">
      <FieldSet
        legend="Image"
        description="The public gallery lays images out in a mosaic, so landscape and portrait both work — the mix is what gives the page its rhythm."
        className="border-t-0 pt-0"
      >
        {/* No removal here: a gallery entry is nothing but its image, so clearing
            it would leave an empty tile. Deleting the entry is the way out. */}
        <ImageField
          name="image"
          currentUrl={initialValues?.imageUrl}
          required={!initialValues}
          aspect="4 / 3"
          previewWidth="w-48"
          allowRemove={false}
          hint={
            initialValues
              ? "Upload a file to replace this image, or leave empty to keep it. To take the image off the site, delete the entry from the gallery list."
              : undefined
          }
        />
      </FieldSet>

      <FieldSet
        legend="Details"
        description="The caption doubles as the image's alt text, so describe what is in the photograph rather than titling it."
      >
        <Field label="Caption" htmlFor="caption">
          <input
            id="caption"
            name="caption"
            defaultValue={initialValues?.caption ?? ""}
            className={INPUT_SIZED}
          />
        </Field>

        <div className="grid gap-lg sm:grid-cols-2">
          <Field label="Category" htmlFor="category" hint="e.g. Office, Team, Events.">
            <input
              id="category"
              name="category"
              defaultValue={initialValues?.category ?? ""}
              className={INPUT_SIZED}
            />
          </Field>

          <Field label="Display order" htmlFor="displayOrder" hint="Lower numbers first.">
            <input
              id="displayOrder"
              name="displayOrder"
              type="number"
              defaultValue={initialValues?.displayOrder ?? 0}
              className={INPUT_SIZED}
            />
          </Field>
        </div>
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
