"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Badge, ErrorState, Panel, PanelHeader, Skeleton } from "@/components/ui/Panel";
import { apiFetch } from "@/lib/api";

type Stats = {
  peopleCount: number;
  insightsCount: number;
  publishedCount: number;
  jobsCount: number;
  testimonialsCount: number;
  clientsCount: number;
  galleryCount: number;
};

type Tile = {
  label: string;
  value: number;
  href: string;
  icon: IconName;
  /** Shown under the number when it needs qualifying. */
  note?: string;
};

/**
 * Dashboard.
 *
 * The counts are the same seven the API already returns; what changed is that
 * they now mean something. Previously every tile showed a number in the same
 * weight with no state — a zero and a fifty looked equally fine, and "Insights"
 * and "Published insights" sat side by side as unrelated figures rather than as
 * a fraction of each other.
 *
 * The tiles that can legitimately be zero on a new install carry a quiet
 * "Nothing yet" badge and link straight to the create form, so the dashboard
 * doubles as a setup checklist.
 */
export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    apiFetch<Stats>("/api/admin/dashboard")
      .then((data) => {
        if (!cancelled) {
          setStats(data);
          setError(null);
        }
      })
      .catch((cause: unknown) => {
        if (cancelled) return;
        const message = cause instanceof Error ? cause.message : "Request failed";
        if (message === "Unauthorized") return;
        setError(message);
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const tiles: Tile[] = stats
    ? [
        { label: "Lawyer profiles", value: stats.peopleCount, href: "/people", icon: "users" },
        {
          label: "Insights",
          value: stats.insightsCount,
          href: "/insights",
          icon: "document",
          note:
            stats.insightsCount > 0
              ? `${stats.publishedCount} published, ${stats.insightsCount - stats.publishedCount} draft`
              : undefined,
        },
        { label: "Job openings", value: stats.jobsCount, href: "/careers", icon: "briefcase" },
        {
          label: "Testimonials",
          value: stats.testimonialsCount,
          href: "/testimonials",
          icon: "quote",
        },
        { label: "Clients", value: stats.clientsCount, href: "/clients", icon: "building" },
        { label: "Gallery images", value: stats.galleryCount, href: "/gallery", icon: "image" },
      ]
    : [];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Everything here is live on the public site. Contact details and homepage copy live under Site & Homepage."
        actions={
          <ButtonLink href="/settings" variant="secondary" icon="settings">
            Site & Homepage
          </ButtonLink>
        }
      />

      {error ? (
        <Panel padded={false}>
          <ErrorState message={error} onRetry={() => setAttempt((n) => n + 1)} />
        </Panel>
      ) : !stats ? (
        <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-[7.5rem] w-full" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
            {tiles.map((tile) => (
              <Link
                key={tile.label}
                href={tile.href}
                className="group flex flex-col justify-between rounded-card border border-rule bg-paper-3 p-lg transition-colors duration-[120ms] ease-out hover:border-rule-strong hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <div className="flex items-start justify-between gap-sm">
                  <span className="text-ink-3 transition-colors duration-[120ms] group-hover:text-accent-deep">
                    <Icon name={tile.icon} size={18} />
                  </span>
                  {tile.value === 0 ? <Badge tone="warn">Nothing yet</Badge> : null}
                </div>

                <div className="mt-lg">
                  <p className="tnum font-display text-3xl leading-none text-ink opsz-display">
                    {tile.value}
                  </p>
                  <p className="mt-2xs text-sm text-ink-2">{tile.label}</p>
                  {tile.note ? (
                    <p className="mt-3xs text-xs text-ink-3">{tile.note}</p>
                  ) : null}
                </div>
              </Link>
            ))}
          </div>

          <Panel className="mt-lg" padded={false}>
            <PanelHeader
              title="Add content"
              description="Jump straight to a create form."
            />
            <div className="grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">
              {[
                { href: "/people/new", label: "New lawyer profile", icon: "users" },
                { href: "/insights/new", label: "New insight article", icon: "document" },
                { href: "/careers/new", label: "New job opening", icon: "briefcase" },
                { href: "/testimonials/new", label: "New testimonial", icon: "quote" },
                { href: "/clients/new", label: "New client", icon: "building" },
                { href: "/gallery/new", label: "Upload gallery image", icon: "upload" },
              ].map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex items-center gap-sm bg-paper-3 px-lg py-md text-sm text-ink-2 transition-colors duration-[120ms] ease-out hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
                >
                  <Icon name={action.icon as IconName} size={16} className="text-ink-3" />
                  <span className="min-w-0 truncate">{action.label}</span>
                  <Icon name="arrow-right" size={14} className="ml-auto text-ink-3" />
                </Link>
              ))}
            </div>
          </Panel>
        </>
      )}
    </>
  );
}
