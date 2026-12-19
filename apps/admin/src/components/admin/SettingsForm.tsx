"use client";

import { useActionState, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, FieldSet, FormActions, INPUT_SIZED } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { apiFetch } from "@/lib/api";

export type SettingsValues = {
  phone: string;
  phoneHref: string;
  email: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  postalCode: string;
  country: string;
  hours: Array<{ days: string; time: string }>;
  social: { linkedin?: string; instagram?: string; facebook?: string };
  sectorsServed: string[];
};

type FormState = { error?: string; ok?: boolean } | undefined;

/**
 * Firm contact details, office hours, social links, sectors.
 *
 * Everything here appears in the public footer colophon and on the contact page,
 * which is worth saying out loud in the UI — it is the one form where a typo is
 * visible on every page of the site at once.
 *
 * Hours and sectors stay as pipe- and newline-delimited textareas, matching the
 * shape the API already accepts. The parsing is unchanged; only the labelling and
 * the live preview of how hours will be read are new.
 */
export function SettingsForm({ initialValues }: { initialValues: SettingsValues }) {
  const [hoursText, setHoursText] = useState(
    initialValues.hours.map((hour) => `${hour.days}|${hour.time}`).join("\n")
  );
  const [sectorsText, setSectorsText] = useState(initialValues.sectorsServed.join("\n"));
  const [dirty, setDirty] = useState(false);

  const parsedHours = hoursText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [days, time] = line.split("|").map((part) => part.trim());
      return { days: days || line, time: time || "" };
    });

  const [state, formAction, pending] = useActionState(
    async (_previous: FormState, formData: FormData): Promise<FormState> => {
      try {
        const sectorsServed = sectorsText
          .split("\n")
          .map((sector) => sector.trim())
          .filter(Boolean);

        await apiFetch("/api/admin/settings", {
          method: "PUT",
          body: JSON.stringify({
            phone: formData.get("phone"),
            phoneHref: formData.get("phoneHref"),
            email: formData.get("email"),
            addressLine1: formData.get("addressLine1"),
            addressLine2: formData.get("addressLine2"),
            city: formData.get("city"),
            postalCode: formData.get("postalCode"),
            country: formData.get("country"),
            hours: parsedHours,
            social: {
              linkedin: String(formData.get("linkedin") ?? ""),
              instagram: String(formData.get("instagram") ?? ""),
              facebook: String(formData.get("facebook") ?? ""),
            },
            sectorsServed,
          }),
        });
        return { ok: true };
      } catch (cause) {
        return {
          error: cause instanceof Error ? cause.message : "Could not save. Please try again.",
        };
      }
    },
    undefined
  );

  // A successful save clears `dirty`; any field change afterwards sets it again,
  // so the button falls back to "Save settings" instead of being stuck on "Saved".
  useEffect(() => {
    if (state?.ok) {
      setDirty(false);
    }
  }, [state]);

  const saved = state?.ok && !dirty;

  return (
    <form
      action={formAction}
      onChange={() => setDirty(true)}
      className="grid gap-xl rounded-card border border-rule bg-paper-3 p-lg"
    >
      <FieldSet
        legend="Contact"
        description="Used in the site header bar, footer on every page, Contact page, and as the fallback on lawyer profiles when their personal contact fields are blank."
        className="border-t-0 pt-0"
      >
        <div className="grid gap-lg sm:grid-cols-2">
          <Field label="Phone (as displayed)" htmlFor="phone" required>
            <input
              id="phone"
              name="phone"
              required
              defaultValue={initialValues.phone}
              className={`${INPUT_SIZED} tnum`}
            />
          </Field>

          <Field
            label="Phone (dial value)"
            htmlFor="phoneHref"
            required
            hint="Digits and country code only, no spaces — this is what a tap dials."
          >
            <input
              id="phoneHref"
              name="phoneHref"
              required
              defaultValue={initialValues.phoneHref}
              className={`${INPUT_SIZED} tnum font-outlier`}
            />
          </Field>
        </div>

        <Field label="Email" htmlFor="email" required>
          <input
            id="email"
            name="email"
            type="email"
            required
            inputMode="email"
            autoComplete="email"
            defaultValue={initialValues.email}
            className={INPUT_SIZED}
          />
        </Field>
        <p className="text-xs text-ink-3">
          After saving, the public site reflects these details within about 60 seconds.
        </p>
      </FieldSet>

      <FieldSet legend="Office" description="Also used for the map on the contact page.">
        <Field label="Address line 1" htmlFor="addressLine1" required>
          <input
            id="addressLine1"
            name="addressLine1"
            required
            defaultValue={initialValues.addressLine1}
            className={INPUT_SIZED}
          />
        </Field>

        <Field label="Address line 2" htmlFor="addressLine2">
          <input
            id="addressLine2"
            name="addressLine2"
            defaultValue={initialValues.addressLine2 ?? ""}
            className={INPUT_SIZED}
          />
        </Field>

        <div className="grid gap-lg sm:grid-cols-3">
          <Field label="City" htmlFor="city" required>
            <input
              id="city"
              name="city"
              required
              defaultValue={initialValues.city}
              className={INPUT_SIZED}
            />
          </Field>
          <Field label="Postal code" htmlFor="postalCode" required>
            <input
              id="postalCode"
              name="postalCode"
              required
              defaultValue={initialValues.postalCode}
              className={`${INPUT_SIZED} tnum`}
            />
          </Field>
          <Field label="Country" htmlFor="country" required>
            <input
              id="country"
              name="country"
              required
              defaultValue={initialValues.country}
              className={INPUT_SIZED}
            />
          </Field>
        </div>
      </FieldSet>

      <FieldSet
        legend="Opening hours"
        description="One line per entry, with a | between the days and the times."
      >
        <Field label="Hours" htmlFor="hours">
          <textarea
            id="hours"
            value={hoursText}
            onChange={(event) => setHoursText(event.target.value)}
            rows={3}
            placeholder={"Monday – Friday|10:00 AM – 7:00 PM"}
            className={`${INPUT_SIZED} resize-y font-outlier text-xs`}
          />
        </Field>

        {parsedHours.length > 0 ? (
          <div className="rounded-card border border-rule bg-paper-2 px-md py-sm">
            <p className="font-outlier text-xs uppercase tracking-[0.12em] text-ink-3">
              Reads as
            </p>
            <dl className="mt-2xs grid gap-3xs">
              {parsedHours.map((hour, index) => (
                <div key={index} className="flex flex-wrap justify-between gap-x-lg text-xs">
                  <dt className="text-ink-2">{hour.days}</dt>
                  <dd className="tnum text-ink">
                    {hour.time || <span className="text-danger">missing time</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </FieldSet>

      <FieldSet
        legend="Social"
        description="Full URLs. Leave a field empty to hide that link from the footer entirely."
      >
        <div className="grid gap-lg sm:grid-cols-3">
          <Field label="LinkedIn" htmlFor="linkedin">
            <input
              id="linkedin"
              name="linkedin"
              type="url"
              placeholder="https://"
              defaultValue={initialValues.social.linkedin ?? ""}
              className={INPUT_SIZED}
            />
          </Field>
          <Field label="Instagram" htmlFor="instagram">
            <input
              id="instagram"
              name="instagram"
              type="url"
              placeholder="https://"
              defaultValue={initialValues.social.instagram ?? ""}
              className={INPUT_SIZED}
            />
          </Field>
          <Field label="Facebook" htmlFor="facebook">
            <input
              id="facebook"
              name="facebook"
              type="url"
              placeholder="https://"
              defaultValue={initialValues.social.facebook ?? ""}
              className={INPUT_SIZED}
            />
          </Field>
        </div>
      </FieldSet>

      <FieldSet
        legend="Sectors served"
        description="Listed on the public Clients page. One sector per line."
      >
        <Field label="Sectors" htmlFor="sectors">
          <textarea
            id="sectors"
            value={sectorsText}
            onChange={(event) => setSectorsText(event.target.value)}
            rows={8}
            className={`${INPUT_SIZED} resize-y`}
          />
        </Field>
      </FieldSet>

      <FormActions error={state?.error}>
        <Button type="submit" state={pending ? "loading" : saved ? "success" : "idle"}>
          {saved && !pending ? "Saved" : "Save settings"}
        </Button>
        {saved && !pending ? (
          <span
            className="flex items-center gap-2xs text-xs text-success"
            role="status"
            aria-live="polite"
          >
            <Icon name="check" size={14} />
            Live across the site.
          </span>
        ) : null}
      </FormActions>
    </form>
  );
}
