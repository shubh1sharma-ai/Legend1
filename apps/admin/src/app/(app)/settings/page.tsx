"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { HomepageForm, type HomepageValues } from "@/components/admin/HomepageForm";
import { SettingsForm, type SettingsValues } from "@/components/admin/SettingsForm";
import { ErrorState, Panel, Skeleton } from "@/components/ui/Panel";
import { apiFetch } from "@/lib/api";

type Tab = "site" | "homepage";

/**
 * Site settings and homepage copy.
 *
 * Two long forms that used to be stacked on one page, which meant scrolling past
 * every contact field to reach the hero copy. They are now tabs — still one
 * route, still one fetch, but only one form on screen at a time.
 *
 * Tab state is deliberately local rather than in the URL: each form owns unsaved
 * input, and a URL-driven tab invites a back-button press that discards it.
 */
export default function SettingsPage() {
  // One settled result keyed by attempt, so "still loading" is derived rather
  // than set synchronously inside the effect (React's set-state-in-effect rule).
  const [result, setResult] = useState<{
    attempt: number;
    settings: SettingsValues | null;
    homepage: HomepageValues | null;
    error: string | null;
  } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [tab, setTab] = useState<Tab>("site");

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      apiFetch<SettingsValues | null>("/api/admin/settings"),
      apiFetch<HomepageValues | null>("/api/admin/homepage"),
    ])
      .then(([site, home]) => {
        if (cancelled) return;
        if (!site || !home) {
          setResult({
            attempt,
            settings: null,
            homepage: null,
            error:
              "Site settings have not been seeded yet. Run `npm run db:seed` in apps/api.",
          });
          return;
        }
        // The API stores hours, social, and sectors as JSON columns, so they can
        // legitimately come back null on a partially-seeded database.
        setResult({
          attempt,
          error: null,
          settings: {
            ...site,
            hours: Array.isArray(site.hours) ? site.hours : [],
            social: site.social ?? {},
            sectorsServed: Array.isArray(site.sectorsServed) ? site.sectorsServed : [],
          },
          homepage: {
            ...home,
            differentiators: Array.isArray(home.differentiators) ? home.differentiators : [],
          },
        });
      })
      .catch((cause: unknown) => {
        if (cancelled) return;
        const message = cause instanceof Error ? cause.message : "Could not load settings";
        if (message === "Unauthorized") return;
        setResult({ attempt, settings: null, homepage: null, error: message });
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const settled = result?.attempt === attempt ? result : null;
  const settings = settled?.settings ?? null;
  const homepage = settled?.homepage ?? null;
  const error = settled?.error ?? null;

  const tabs: Array<{ id: Tab; label: string }> = [
    { id: "site", label: "Site details" },
    { id: "homepage", label: "Homepage copy" },
  ];

  return (
    <>
      <PageHeader
        title="Site & Homepage"
        description="Contact details, opening hours, and the copy at the top of the homepage. Everything here is visible on the public site."
      />

      {error ? (
        <Panel padded={false}>
          <ErrorState message={error} onRetry={() => setAttempt((n) => n + 1)} />
        </Panel>
      ) : !settings || !homepage ? (
        <div
          className="grid gap-lg rounded-card border border-rule bg-paper-3 p-lg"
          aria-busy="true"
        >
          <span className="sr-only">Loading settings</span>
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="grid gap-2xs">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-9 w-full" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <div
            role="tablist"
            aria-label="Settings sections"
            className="mb-lg flex gap-2xs border-b border-rule"
          >
            {tabs.map((entry) => {
              const active = tab === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  id={`tab-${entry.id}`}
                  aria-selected={active}
                  aria-controls={`panel-${entry.id}`}
                  onClick={() => setTab(entry.id)}
                  className={`relative -mb-px px-md py-sm text-sm transition-colors duration-[120ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
                    active ? "text-ink" : "text-ink-3 hover:text-ink"
                  }`}
                >
                  {entry.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent transition-transform duration-[220ms] ease-out ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Both panels stay mounted — unmounting the hidden one would discard
              whatever the user had typed in it. */}
          <div
            role="tabpanel"
            id="panel-site"
            aria-labelledby="tab-site"
            hidden={tab !== "site"}
          >
            <SettingsForm initialValues={settings} />
          </div>

          <div
            role="tabpanel"
            id="panel-homepage"
            aria-labelledby="tab-homepage"
            hidden={tab !== "homepage"}
          >
            <HomepageForm initialValues={homepage} />
          </div>
        </>
      )}
    </>
  );
}
