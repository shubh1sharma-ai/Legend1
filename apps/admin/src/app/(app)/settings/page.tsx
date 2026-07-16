"use client";

import { useEffect, useState } from "react";
import { SettingsForm, type SettingsValues } from "@/components/admin/SettingsForm";
import { HomepageForm, type HomepageValues } from "@/components/admin/HomepageForm";
import { apiFetch } from "@/lib/api";

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsValues | null>(null);
  const [homepage, setHomepage] = useState<HomepageValues | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      apiFetch<SettingsValues | null>("/api/admin/settings"),
      apiFetch<HomepageValues | null>("/api/admin/homepage"),
    ])
      .then(([s, h]) => {
        if (!s || !h) {
          setError("Settings not seeded yet. Run npm run db:seed in apps/api.");
          return;
        }
        setSettings({
          ...s,
          hours: Array.isArray(s.hours) ? s.hours : [],
          social: s.social ?? {},
          sectorsServed: Array.isArray(s.sectorsServed) ? s.sectorsServed : [],
        });
        setHomepage({
          ...h,
          differentiators: Array.isArray(h.differentiators) ? h.differentiators : [],
        });
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load"));
  }, []);

  if (error) {
    return <p className="text-sm text-red-600">{error}</p>;
  }
  if (!settings || !homepage) {
    return <p className="text-sm text-ink/50">Loading…</p>;
  }

  return (
    <div className="space-y-16">
      <div>
        <h1 className="font-serif text-2xl text-navy-950">Site settings</h1>
        <p className="mt-2 text-sm text-ink/60">
          Contact details, office hours, social links, and sectors served.
        </p>
        <SettingsForm initialValues={settings} />
      </div>
      <div>
        <h2 className="font-serif text-2xl text-navy-950">Homepage content</h2>
        <p className="mt-2 text-sm text-ink/60">Hero copy, CTAs, and differentiators.</p>
        <HomepageForm initialValues={homepage} />
      </div>
    </div>
  );
}
