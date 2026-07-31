"use client";

import { ImageField } from "@/components/admin/ImageField";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field, FieldSet, FormActions, INPUT_SIZED } from "@/components/ui/Field";
import { Switch } from "@/components/ui/Switch";
import { useAdminForm } from "@/lib/useAdminForm";

export type InsightFormValues = {
  id?: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string;
  published: boolean;
  coverImageUrl?: string | null;
};

export function InsightForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: InsightFormValues;
  submitLabel: string;
}) {
  const { action, error, buttonState, pending, cancelHref } = useAdminForm({
    resource: "insights",
    id: initialValues?.id,
    asFormData: true,
  });

  return (
    <form action={action} className="grid gap-xl rounded-card border border-rule bg-paper-3 p-lg">
      <FieldSet
        legend="Article"
        description="The summary is what shows on the Insights index and in search results, so write it as a standalone sentence."
        className="border-t-0 pt-0"
      >
        <Field label="Title" htmlFor="title" required>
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

          <Field
            label="Category"
            htmlFor="category"
            required
            hint="e.g. Corporate, Disputes, Regulatory."
          >
            <input
              id="category"
              name="category"
              required
              defaultValue={initialValues?.category}
              className={INPUT_SIZED}
            />
          </Field>
        </div>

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
      </FieldSet>

      <FieldSet legend="Body" description="Separate paragraphs with a blank line.">
        <Field label="Body" htmlFor="body" required>
          <textarea
            id="body"
            name="body"
            rows={16}
            required
            defaultValue={initialValues?.body}
            className={`${INPUT_SIZED} resize-y font-outlier text-sm leading-relaxed`}
          />
        </Field>
      </FieldSet>

      <FieldSet
        legend="Cover image"
        description="Optional. Without one, the article shows a geometric mark generated from its slug — consistent and unique per article."
      >
        <ImageField
          name="cover"
          currentUrl={initialValues?.coverImageUrl}
          aspect="16 / 9"
          previewWidth="w-48"
          accept="image/png,image/jpeg,image/webp"
          removeHint="The article will fall back to the geometric mark generated from its slug."
        />
      </FieldSet>

      <FieldSet
        legend="Visibility"
        description="Drafts are invisible on the public site until published."
      >
        <Switch
          name="published"
          defaultChecked={initialValues?.published ?? false}
          label="Published"
          description="Show this article on the public Insights page."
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
