"use client";

import { useActionState, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Field, INPUT_CLASS } from "./formStyles";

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

export function SettingsForm({ initialValues }: { initialValues: SettingsValues }) {
  const [hoursText, setHoursText] = useState(
    initialValues.hours.map((h) => `${h.days}|${h.time}`).join("\n")
  );
  const [sectorsText, setSectorsText] = useState(initialValues.sectorsServed.join("\n"));

  const [state, formAction, pending] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      try {
        const hours = hoursText
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line) => {
            const [days, time] = line.split("|").map((p) => p.trim());
            return { days: days || line, time: time || "" };
          });
        const sectorsServed = sectorsText
          .split("\n")
          .map((s) => s.trim())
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
            hours,
            social: {
              linkedin: String(formData.get("linkedin") ?? ""),
              instagram: String(formData.get("instagram") ?? ""),
              facebook: String(formData.get("facebook") ?? ""),
            },
            sectorsServed,
          }),
        });
        return { ok: true };
      } catch (err) {
        return { error: err instanceof Error ? err.message : "Save failed" };
      }
    },
    undefined
  );

  return (
    <form action={formAction} className="mt-8 max-w-2xl space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Phone (display)" htmlFor="phone">
          <input id="phone" name="phone" required defaultValue={initialValues.phone} className={INPUT_CLASS} />
        </Field>
        <Field label="Phone (tel: href)" htmlFor="phoneHref" hint="Digits only, with country code">
          <input
            id="phoneHref"
            name="phoneHref"
            required
            defaultValue={initialValues.phoneHref}
            className={INPUT_CLASS}
          />
        </Field>
      </div>
      <Field label="Email" htmlFor="email">
        <input id="email" name="email" type="email" required defaultValue={initialValues.email} className={INPUT_CLASS} />
      </Field>
      <Field label="Address line 1" htmlFor="addressLine1">
        <input
          id="addressLine1"
          name="addressLine1"
          required
          defaultValue={initialValues.addressLine1}
          className={INPUT_CLASS}
        />
      </Field>
      <Field label="Address line 2" htmlFor="addressLine2">
        <input
          id="addressLine2"
          name="addressLine2"
          defaultValue={initialValues.addressLine2 ?? ""}
          className={INPUT_CLASS}
        />
      </Field>
      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="City" htmlFor="city">
          <input id="city" name="city" required defaultValue={initialValues.city} className={INPUT_CLASS} />
        </Field>
        <Field label="Postal code" htmlFor="postalCode">
          <input
            id="postalCode"
            name="postalCode"
            required
            defaultValue={initialValues.postalCode}
            className={INPUT_CLASS}
          />
        </Field>
        <Field label="Country" htmlFor="country">
          <input id="country" name="country" required defaultValue={initialValues.country} className={INPUT_CLASS} />
        </Field>
      </div>
      <Field label="Office hours" hint="One per line: Days|Time">
        <textarea
          value={hoursText}
          onChange={(e) => setHoursText(e.target.value)}
          rows={3}
          className={INPUT_CLASS}
        />
      </Field>
      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="LinkedIn URL" htmlFor="linkedin">
          <input
            id="linkedin"
            name="linkedin"
            defaultValue={initialValues.social.linkedin ?? ""}
            className={INPUT_CLASS}
          />
        </Field>
        <Field label="Instagram URL" htmlFor="instagram">
          <input
            id="instagram"
            name="instagram"
            defaultValue={initialValues.social.instagram ?? ""}
            className={INPUT_CLASS}
          />
        </Field>
        <Field label="Facebook URL" htmlFor="facebook">
          <input
            id="facebook"
            name="facebook"
            defaultValue={initialValues.social.facebook ?? ""}
            className={INPUT_CLASS}
          />
        </Field>
      </div>
      <Field label="Sectors served" hint="One sector per line (shown on Clients page)">
        <textarea
          value={sectorsText}
          onChange={(e) => setSectorsText(e.target.value)}
          rows={6}
          className={INPUT_CLASS}
        />
      </Field>
      {state?.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      {state?.ok ? <p className="text-sm text-green-700">Saved.</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-sm bg-brass-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brass-400 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save settings"}
      </button>
    </form>
  );
}
