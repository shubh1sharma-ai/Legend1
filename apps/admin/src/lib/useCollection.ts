"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "./api";

export type CollectionStatus = "loading" | "ready" | "error";

type Result<T> = {
  /** Which request produced this — used to tell fresh results from stale ones. */
  nonce: number;
  status: "ready" | "error";
  data: T[];
  error: string | null;
};

/**
 * Loads a collection from the admin API and tracks its four real states.
 *
 * Every list page previously did this:
 *
 *     useEffect(() => { load().catch(console.error) }, [])
 *
 * which meant a failed request logged to a console nobody has open and left the
 * page showing the empty state forever — indistinguishable from "there is no
 * content", which is exactly the wrong thing to tell someone managing content.
 *
 * `status` is *derived* by comparing the settled result's nonce against the
 * current one, rather than being set to "loading" at the top of the effect.
 * Calling setState synchronously in an effect body schedules a second render
 * pass before paint; deriving it gets the same behaviour in one pass, and is
 * what React's `set-state-in-effect` rule is pointing at.
 *
 * `reload` is stable and safe to pass to a retry button or call after a delete.
 * The in-flight request is cancelled on unmount, so a slow response cannot set
 * state on a torn-down component.
 */
export function useCollection<T>(path: string) {
  const [result, setResult] = useState<Result<T> | null>(null);
  const [nonce, setNonce] = useState(0);

  const reload = useCallback(() => setNonce((value) => value + 1), []);

  useEffect(() => {
    let cancelled = false;

    apiFetch<T[]>(path)
      .then((rows) => {
        if (cancelled) return;
        setResult({
          nonce,
          status: "ready",
          data: Array.isArray(rows) ? rows : [],
          error: null,
        });
      })
      .catch((cause: unknown) => {
        if (cancelled) return;
        const message = cause instanceof Error ? cause.message : "Request failed";
        // apiFetch handles 401 by clearing the token and redirecting to /login;
        // surfacing it inline would flash a misleading message over a page that
        // is already navigating away.
        if (message === "Unauthorized") return;
        setResult({ nonce, status: "error", data: [], error: message });
      });

    return () => {
      cancelled = true;
    };
  }, [path, nonce]);

  const settled = result?.nonce === nonce;
  const status: CollectionStatus = settled ? result.status : "loading";

  return {
    // Keep the previous rows visible while a reload is in flight rather than
    // blanking the table.
    data: result?.data ?? [],
    status,
    error: settled ? result.error : null,
    reload,
  } as const;
}
