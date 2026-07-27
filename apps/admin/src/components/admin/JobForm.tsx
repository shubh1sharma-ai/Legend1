"use client";

import { Button, ButtonLink } from "@/components/ui/Button";
import { Field, FieldSet, FormActions, INPUT_SIZED } from "@/components/ui/Field";
import { Switch } from "@/components/ui/Switch";
import { useAdminForm } from "@/lib/useAdminForm";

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

export function JobForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: JobValues;
  submitLabel: string;
}) {
  const { action, error, buttonState, pending, cancelHref } = useAdminForm({
    resource: "jobs",
    id: initialValues?.id,
    redirectTo: "/careers",
    transform: (formData) => ({
      slug: formData.get("slug"),
      title: formData.get("title"),
      type: formData.get("type"),
      location: formData.get("location"),
      summary: formData.get("summary"),
      description: formData.get("description") || null,
      // An unchecked checkbox submits nothing at all, so absence means false.
      active: formData.get("active") === "on",
    }),
  });

  return (
    <form action={action} className="grid gap-xl rounded-card border border-rule bg-paper-3 p-lg">
      <FieldSet legend="Role" className="border-t-0 pt-0">
        <Field label="Job title" htmlFor="title" required>
          <input
            id="title"
            name="title"
            required
            defaultValue={initialValues?.title}
            className={INPUT_SIZED}
          />
        </Field>

        <div className="grid gap-lg sm:grid-cols-2">
          <Field
            label="Slug"
            htmlFor="slug"
            required
            hint="Lowercase letters, numbers, and hyphens."
          >
            <input
              id="slug"
              name="slug"
              required
              pattern="[a-z0-9-]+"
              title="Lowercase letters, numbers, and hyphens only"
              defaultValue={initialValues?.slug}
              className={INPUT_SIZED}
            />
          </Field>

          <Field label="Employment type" htmlFor="type" required hint="e.g. Full-time.">
            <input
              id="type"
              name="type"
              required
              defaultValue={initialValues?.type ?? "Full-time"}
              className={INPUT_SIZED}
            />
          </Field>
        </div>

        <Field label="Location" htmlFor="location" required>
          <input
            id="location"
            name="location"
            required
            defaultValue={initialValues?.location}
            className={INPUT_SIZED}
          />
        </Field>
      </FieldSet>

      <FieldSet
        legend="Description"
        description="The summary shows on the Careers list. The full description feeds the structured job posting that search engines read."
      >
        <Field label="Summary" htmlFor="summary" required>
          <textarea
            id="summary"
            name="summary"
            rows={3}
            required
            defaultValue={initialValues?.summary}
            className={`${INPUT_SIZED} resize-y`}
          />
        </Field>

        <Field label="Full description" htmlFor="description">
          <textarea
            id="description"
            name="description"
            rows={10}
            defaultValue={initialValues?.description ?? ""}
            className={`${INPUT_SIZED} resize-y`}
          />
        </Field>
      </FieldSet>

      <FieldSet legend="Visibility">
        <Switch
          name="active"
          defaultChecked={initialValues?.active ?? true}
          label="Open"
          description="Closed roles are hidden from the public Careers page."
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
