"use client";

import { ImageField } from "@/components/admin/ImageField";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field, FieldSet, FormActions, INPUT_SIZED, Select } from "@/components/ui/Field";
import { useAdminForm } from "@/lib/useAdminForm";

export type TestimonialValues = {
  id?: string;
  quote: string;
  authorName?: string;
  authorTitle?: string | null;
  rating: number | null;
  photoUrl?: string | null;
  displayOrder?: number;
};

export function TestimonialForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: TestimonialValues;
  submitLabel: string;
}) {
  const { action, error, buttonState, pending, cancelHref } = useAdminForm({
    resource: "testimonials",
    id: initialValues?.id,
    asFormData: true,
  });

  return (
    <form action={action} className="grid gap-xl rounded-card border border-rule bg-paper-3 p-lg">
      <FieldSet
        legend="Quote"
        description="Runs at display size on the public page, so a focused two or three sentences reads far better than a long paragraph."
        className="border-t-0 pt-0"
      >
        <Field label="Quote" htmlFor="quote" required>
          <textarea
            id="quote"
            name="quote"
            rows={5}
            required
            defaultValue={initialValues?.quote}
            className={`${INPUT_SIZED} resize-y`}
          />
        </Field>
      </FieldSet>

      <FieldSet legend="Attribution">
        <div className="grid gap-lg sm:grid-cols-2">
          <Field label="Author name" htmlFor="authorName" required>
            <input
              id="authorName"
              name="authorName"
              required
              defaultValue={initialValues?.authorName ?? ""}
              className={INPUT_SIZED}
            />
          </Field>

          <Field
            label="Author title"
            htmlFor="authorTitle"
            hint="Role and organisation, if permitted."
          >
            <input
              id="authorTitle"
              name="authorTitle"
              defaultValue={initialValues?.authorTitle ?? ""}
              className={INPUT_SIZED}
            />
          </Field>
        </div>

        <div className="grid gap-lg sm:grid-cols-2">
          <Field label="Rating" htmlFor="rating" hint="Optional. Leave unset to hide it.">
            <Select
              id="rating"
              name="rating"
              defaultValue={initialValues?.rating != null ? String(initialValues.rating) : ""}
            >
              <option value="">No rating</option>
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>
                  {value} of 5
                </option>
              ))}
            </Select>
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

      <FieldSet
        legend="Photograph"
        description="Optional. Without one, the author's initials are shown instead."
      >
        <ImageField
          name="photo"
          currentUrl={initialValues?.photoUrl}
          aspect="1 / 1"
          previewWidth="w-24"
          removeHint="The author's initials will be shown instead."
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
