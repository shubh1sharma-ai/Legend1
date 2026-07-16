"use client";

import { useState, type FormEvent } from "react";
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots fill hidden fields; humans leave this empty.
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
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setStatus("sent");
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="company_website">Company website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink/80">
            {labels.name}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-2 w-full rounded-sm border border-line bg-white px-4 py-2.5 text-sm text-ink focus:border-navy-950 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-ink/80">
            {labels.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-sm border border-line bg-white px-4 py-2.5 text-sm text-ink focus:border-navy-950 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="practiceArea" className="text-sm font-medium text-ink/80">
          {labels.practiceArea}
        </label>
        <select
          id="practiceArea"
          name="practiceArea"
          className="mt-2 w-full rounded-sm border border-line bg-white px-4 py-2.5 text-sm text-ink focus:border-navy-950 focus:outline-none"
          defaultValue=""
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
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink/80">
          {labels.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full rounded-sm border border-line bg-white px-4 py-2.5 text-sm text-ink focus:border-navy-950 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="rounded-sm bg-brass-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brass-400"
      >
        {labels.sendEnquiry}
      </button>

      {status === "sent" ? (
        <p className="text-sm text-ink/60">
          {labels.sentHint}{" "}
          <a href={`mailto:${email}`} className="font-semibold text-navy-950">
            {email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
