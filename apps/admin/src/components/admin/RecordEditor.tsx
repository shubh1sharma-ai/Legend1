"use client";

import { useEffect, useState, type ReactNode } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { ErrorState, Panel, Skeleton } from "@/components/ui/Panel";
import { apiFetch } from "@/lib/api";

/**
 * Loads one record for an edit form.
 *
 * The seven edit pages each hand-rolled this: a `useEffect`, a `useState`, a
 * `.catch(console.error)`, and `<p>Loading…</p>`. The `console.error` was the
 * problem — a failed load left the page showing "Loading…" forever with the
 * reason only in a console the editor does not have open.
 *
 * Here a failure is a visible error with a retry, and loading is a skeleton the
 * shape of the form rather than a line of text.
 */
export function RecordEditor<T>({
  resource,
  id,
  backHref,
  backLabel,
  title,
  description,
  children,
}: {
  /** API segment, e.g. `people` → /api/admin/people/:id. */
  resource: string;
  id: string;
  backHref: string;
  backLabel: string;
  /** Given the loaded record, so the heading can name it. */
  title: (record: T) => string;
  description?: string;
  children: (record: T) => ReactNode;
}) {
  // One settled result keyed by attempt, so "still loading" is derived rather
  // than set synchronously inside the effect (React's set-state-in-effect rule).
  const [result, setResult] = useState<
    { attempt: number; record: T | null; error: string | null } | null
  >(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    apiFetch<T>(`/api/admin/${resource}/${id}`)
      .then((data) => {
        if (!cancelled) setResult({ attempt, record: data, error: null });
      })
      .catch((cause: unknown) => {
        if (cancelled) return;
        const message = cause instanceof Error ? cause.message : "Could not load this record";
        if (message === "Unauthorized") return;
        setResult({ attempt, record: null, error: message });
      });

    return () => {
      cancelled = true;
    };
  }, [resource, id, attempt]);

  const settled = result?.attempt === attempt ? result : null;
  const record = settled?.record ?? null;
  const error = settled?.error ?? null;

  if (error) {
    return (
      <>
        <PageHeader title="Edit" backHref={backHref} backLabel={backLabel} />
        <Panel padded={false}>
          <ErrorState message={error} onRetry={() => setAttempt((n) => n + 1)} />
        </Panel>
      </>
    );
  }

  if (!record) {
    return (
      <>
        <PageHeader title="Edit" backHref={backHref} backLabel={backLabel} />
        <div
          className="grid gap-lg rounded-card border border-rule bg-paper-3 p-lg"
          aria-busy="true"
        >
          <span className="sr-only">Loading</span>
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="grid gap-2xs">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-9 w-full" />
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title={title(record)}
        description={description}
        backHref={backHref}
        backLabel={backLabel}
      />
      {children(record)}
    </>
  );
}
