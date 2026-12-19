"use client";

import { Button, ButtonLink } from "@/components/ui/Button";
import { Field, FieldSet, FormActions, INPUT_SIZED, Select } from "@/components/ui/Field";
import { ImageField } from "@/components/admin/ImageField";
import { useAdminForm } from "@/lib/useAdminForm";

export type PersonFormValues = {
  id?: string;
  slug: string;
  name: string;
  title: string;
  group: "LEADERSHIP" | "ADVISORY_BOARD" | "TEAM";
  bio: string[];
  credentials: string[];
  email?: string | null;
  phone?: string | null;
  phoneHref?: string | null;
  photoUrl: string | null;
  displayOrder: number;
};

const GROUP_LABELS: Record<PersonFormValues["group"], string> = {
  LEADERSHIP: "Leadership",
  ADVISORY_BOARD: "Advisory Board",
  TEAM: "Team",
};

/**
 * Lawyer profile.
 *
 * Grouped into Identity / Biography / Photograph rather than one flat column of
 * nine inputs. Submits as multipart because of the photo upload, so the API
 * reads the same FormData it always did — no endpoint change.
 */
export function PersonForm({
  initialValues,
  submitLabel,
}: {
  initialValues?: PersonFormValues;
  submitLabel: string;
}) {
  const { action, error, buttonState, pending, cancelHref } = useAdminForm({
    resource: "people",
    id: initialValues?.id,
    asFormData: true,
  });

  return (
    <form action={action} className="grid gap-xl rounded-card border border-rule bg-paper-3 p-lg">
      <FieldSet
        legend="Identity"
        description="The slug becomes the profile's public URL, so changing it on an existing profile breaks any links already shared."
        className="border-t-0 pt-0"
      >
        <div className="grid gap-lg sm:grid-cols-2">
          <Field label="Full name" htmlFor="name" required>
            <input
              id="name"
              name="name"
              required
              defaultValue={initialValues?.name}
              className={INPUT_SIZED}
            />
          </Field>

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
        </div>

        <Field label="Title or role" htmlFor="title" required>
          <input
            id="title"
            name="title"
            required
            defaultValue={initialValues?.title}
            className={INPUT_SIZED}
          />
        </Field>

        <div className="grid gap-lg sm:grid-cols-2">
          <Field label="Group" htmlFor="group">
            <Select id="group" name="group" defaultValue={initialValues?.group ?? "TEAM"}>
              {Object.entries(GROUP_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>

          <Field
            label="Display order"
            htmlFor="displayOrder"
            hint="Lower numbers appear first within the group."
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
      </FieldSet>

      <FieldSet legend="Biography" description="Shown on the individual profile page.">
        <Field label="Bio" htmlFor="bio" hint="One paragraph per line.">
          <textarea
            id="bio"
            name="bio"
            rows={7}
            defaultValue={initialValues?.bio.join("\n")}
            className={`${INPUT_SIZED} resize-y`}
          />
        </Field>

        <Field
          label="Credentials"
          htmlFor="credentials"
          hint="Comma-separated degrees, bar admissions, or affiliations. Shown on the public profile when filled."
        >
          <input
            id="credentials"
            name="credentials"
            defaultValue={initialValues?.credentials.join(", ")}
            placeholder="e.g. B.A. LL.B. (Hons.), Advocate, Supreme Court of India"
            className={INPUT_SIZED}
          />
        </Field>
      </FieldSet>

      <FieldSet
        legend="Contact"
        description="Optional. Leave blank to show the firm phone and email from Settings on this person's profile."
      >
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            defaultValue={initialValues?.email ?? ""}
            placeholder="lawyer@indolegalservices.com"
            className={INPUT_SIZED}
          />
        </Field>
        <div className="grid gap-lg sm:grid-cols-2">
          <Field label="Phone (as displayed)" htmlFor="phone">
            <input
              id="phone"
              name="phone"
              defaultValue={initialValues?.phone ?? ""}
              className={`${INPUT_SIZED} tnum`}
            />
          </Field>
          <Field
            label="Phone (dial value)"
            htmlFor="phoneHref"
            hint="Digits only, with country code — used for tap-to-call links."
          >
            <input
              id="phoneHref"
              name="phoneHref"
              defaultValue={initialValues?.phoneHref ?? ""}
              className={`${INPUT_SIZED} tnum font-outlier`}
            />
          </Field>
        </div>
      </FieldSet>

      <FieldSet
        legend="Photograph"
        description="Portrait orientation works best — the public site crops to 3:4. Without a photograph the profile shows a generated monogram tile."
      >
        <ImageField
          name="photo"
          currentUrl={initialValues?.photoUrl}
          aspect="3 / 4"
          previewWidth="w-32"
          accept="image/png,image/jpeg,image/webp"
          removeHint="The profile will fall back to a generated monogram tile."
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
