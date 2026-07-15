"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/data/site";

const practiceOptions = [
  "Mergers & Acquisitions",
  "Private Equity & Venture Capital",
  "Banking & Finance",
  "Commercial Litigation",
  "Arbitration & Mediation",
  "Insolvency & Restructuring",
  "Other",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const practiceArea = String(data.get("practiceArea") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = `Enquiry from ${name}${practiceArea ? ` — ${practiceArea}` : ""}`;
    const body = `${message}\n\n—\n${name}\n${email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setStatus("sent");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink/80">
            Full name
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
            Email address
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
          Practice area
        </label>
        <select
          id="practiceArea"
          name="practiceArea"
          className="mt-2 w-full rounded-sm border border-line bg-white px-4 py-2.5 text-sm text-ink focus:border-navy-950 focus:outline-none"
          defaultValue=""
        >
          <option value="" disabled>
            Select an area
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
          How can we help?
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
        Send Enquiry
      </button>

      {status === "sent" ? (
        <p className="text-sm text-ink/60">
          Your email client should now open with this enquiry addressed to
          our team. If it doesn&apos;t, write to us directly at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-navy-950">
            {site.email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
