"use client";

import { Button, ButtonLink } from "@/components/ui/Button";
import { Field, FieldSet, FormActions, INPUT_SIZED } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { useAdminForm, toNumber } from "@/lib/useAdminForm";

export type MetricValues = {
  id: string;
  key: string;
  label: string;
  value: string;
  displayOrder: number;
};

/**
 * A homepage stat-strip figure.
 *
 * The note about honesty is not decoration: this is the single place the
 * homepage's numbers come from, and the fabricated fallbacks that used to sit in
 * the page component were removed precisely so that whatever is typed here is
 * the whole truth of what visitors see.
 */
export function MetricForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: MetricValues;
  submitLabel: string;
}) {
  const { action, error, buttonState, pending, cancelHref } = useAdminForm({
    resource: "metrics",
    id: initialValues?.id,
    transform: (formData) => ({
      key: formData.get("key"),
      label: formData.get("label"),
      value: formData.get("value"),
      displayOrder: toNumber(formData.get("displayOrder")),
    }),
  });

  return (
    <form action={action} className="grid gap-xl rounded-card border border-rule bg-paper-3 p-lg">
      <div className="flex items-start gap-sm rounded-card border border-accent/25 bg-accent-soft/50 px-md py-sm">
        <span className="mt-[1px] shrink-0 text-accent-deep">
          <Icon name="info" size={15} />
        </span>
        <p className="text-pretty text-xs text-ink-2">
          This figure appears on the homepage exactly as typed. Publish only numbers the firm
          can substantiate — nothing here is estimated or generated.
        </p>
      </div>

      <FieldSet legend="Figure" className="border-t-0 pt-0">
        <div className="grid gap-lg sm:grid-cols-2">
          <Field
            label="Value"
            htmlFor="value"
            required
            hint="The large number. Include any suffix, e.g. 12+."
          >
            <input
              id="value"
              name="value"
              required
              defaultValue={initialValues?.value}
              className={`${INPUT_SIZED} tnum`}
            />
          </Field>

          <Field
            label="Display order"
            htmlFor="displayOrder"
            hint="Lower numbers appear first."
          >
            <input
              id="displayOrder"
              name="displayOrder"
              type="number"
              defaultValue={initialValues?.displayOrder ?? 0}
              className={INPUT_SIZED}
            />
          </Field>
        </div>

        <Field
          label="Label"
          htmlFor="label"
          required
          hint="The line beneath the number, e.g. Years in practice."
        >
          <input
            id="label"
            name="label"
            required
            defaultValue={initialValues?.label}
            className={INPUT_SIZED}
          />
        </Field>

        <Field
          label="Key"
          htmlFor="key"
          required
          hint="A unique identifier used internally, e.g. years-in-practice. Not shown publicly."
        >
          <input
            id="key"
            name="key"
            required
            pattern="[a-z0-9-]+"
            title="Lowercase letters, numbers, and hyphens only"
            defaultValue={initialValues?.key}
            className={`${INPUT_SIZED} font-outlier`}
          />
        </Field>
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
