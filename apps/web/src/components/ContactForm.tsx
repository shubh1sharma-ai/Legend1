"use client";

import { useId, useState, type FormEvent } from "react";
import { Action } from "@/components/ui/Action";
import { Field, FIELD_CLASS } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { siteDefaults } from "@/lib/data/site";

const defaultPracticeOptions = [
  "Mergers & Acquisitions",
  "Private Equity & Venture Capital",
  "Banking & Finance",
  "Commercial Litigation",
  "Arbitration & Mediation",
  "Insolvency & Restructuring",
  "Other",
];

export type ContactFormLabels = {
  name: string;
  email: string;
  practiceArea: string;
  message: string;
  selectPractice: string;
  sendEnquiry: string;
  sentHint: string;
};

/**
 * The enquiry form. Behaviour is unchanged — it composes a `mailto:` and hands
 * off to the visitor's mail client, and the honeypot still silently absorbs bots.
 * What changed is the presentation and the state handling.
 *
 * Success is quiet: the form is replaced by a confirmation with the firm's
 * address rather than firing a toast (design.md § Microinteractions stance).
 * `mailto:` gives no delivery guarantee, so the confirmation says what actually
 * happened — your mail client should have opened — instead of claiming the
 * message was sent.
 */
export function ContactForm({
  email = siteDefaults.email,
  labels,
  practiceOptions = defaultPracticeOptions,
}: {
  email?: string;
  labels: ContactFormLabels;
  practiceOptions?: string[];
}) {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const id = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    // Honeypot — bots fill hidden fields; humans leave this empty. Show the
    // success state anyway so a bot cannot detect that it was caught.
    if (String(data.get("company_website") ?? "").trim()) {
      setStatus("sent");
      return;
    }

    const name = String(data.get("name") ?? "");
    const senderEmail = String(data.get("email") ?? "");
    const practiceArea = String(data.get("practiceArea") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = `Enquiry from ${name}${practiceArea ? ` — ${practiceArea}` : ""}`;
    const body = `${message}\n\n—\n${name}\n${senderEmail}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-t border-accent pt-lg">
        <p className="flex items-center gap-xs font-outlier text-xs uppercase tracking-[0.14em] text-accent-deep">
          <Icon name="check" size={16} />
          {labels.sendEnquiry}
        </p>
        <p className="mt-md max-w-[52ch] text-pretty leading-relaxed text-ink-2">
          {labels.sentHint}{" "}
          <a
            href={`mailto:${email}`}
            className="font-medium text-accent-deep underline decoration-1 underline-offset-[0.3em] hover:decoration-2"
          >
            {email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative grid gap-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={`${id}-company`}>Company website</label>
        <input
          id={`${id}-company`}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-xl sm:grid-cols-2">
        <Field label={labels.name} htmlFor={`${id}-name`} required>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            className={FIELD_CLASS}
          />
        </Field>

        <Field label={labels.email} htmlFor={`${id}-email`} required>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            className={FIELD_CLASS}
          />
        </Field>
      </div>

      <Field label={labels.practiceArea} htmlFor={`${id}-practice`}>
        <div className="relative">
          <select
            id={`${id}-practice`}
            name="practiceArea"
            defaultValue=""
            className={`${FIELD_CLASS} pr-xl`}
          >
            <option value="" disabled>
              {labels.selectPractice}
            </option>
            {practiceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <Icon
            name="chevron-down"
            size={16}
            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink-3"
          />
        </div>
      </Field>

      <Field label={labels.message} htmlFor={`${id}-message`} required>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          rows={5}
          className={`${FIELD_CLASS} resize-y`}
        />
      </Field>

      <div>
        <Action type="submit">{labels.sendEnquiry}</Action>
      </div>
    </form>
  );
}
