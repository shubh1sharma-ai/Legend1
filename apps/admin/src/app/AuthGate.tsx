"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { apiFetch, clearToken, getToken } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

type User = { id: string; name: string; email: string; role: string };

type Phase =
  | { kind: "checking" }
  | { kind: "authed"; user: User }
  | { kind: "failed"; message: string };

/**
 * Session gate for the whole admin.
 *
 * Two behaviours the previous version was missing:
 *
 * 1. **A real loading state.** It rendered the word "Loading…" centred on an
 *    empty page. Now it renders the shape of the shell, so the layout does not
 *    jump when the session resolves.
 * 2. **A distinction between "logged out" and "the API is down".** Previously
 *    any failure from `/api/auth/me` cleared the token and bounced to /login,
 *    which meant a backend restart silently logged everyone out and looked like
 *    their password had stopped working. A network failure now keeps the token
 *    and offers a retry; only a genuine 401 clears it.
 */
export function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>({ kind: "checking" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }

    let cancelled = false;

    apiFetch<{ user: User }>("/api/auth/me")
      .then((data) => {
        if (!cancelled) setPhase({ kind: "authed", user: data.user });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message = error instanceof Error ? error.message : "Could not verify session";

        // apiFetch already clears the token and redirects on a 401. Anything
        // else is an infrastructure problem, not an auth problem — keep the
        // session and let the user retry.
        if (message === "Unauthorized") return;
        setPhase({ kind: "failed", message });
      });

    return () => {
      cancelled = true;
    };
  }, [router, attempt]);

  if (phase.kind === "failed") {
    return (
      <div className="grid min-h-screen place-items-center bg-paper-2 px-lg">
        <div
          role="alert"
          className="w-full max-w-sm rounded-card border border-rule bg-paper-3 p-lg text-center"
        >
          <span className="mx-auto grid h-11 w-11 place-items-center rounded-card border border-danger/25 bg-danger-soft text-danger">
            <Icon name="alert-triangle" size={20} />
          </span>
          <h1 className="mt-md text-base opsz-display-s">Can&rsquo;t reach the server</h1>
          <p className="mt-2xs text-pretty text-sm text-ink-3">{phase.message}</p>
          <div className="mt-lg flex justify-center gap-sm">
            <Button
              onClick={() => {
                setPhase({ kind: "checking" });
                setAttempt((n) => n + 1);
              }}
            >
              Retry
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                clearToken();
                router.replace("/login");
              }}
            >
              Sign out
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (phase.kind === "checking") return <ShellSkeleton />;

  return (
    <AdminShell
      session={{ name: phase.user.name, email: phase.user.email, role: phase.user.role }}
      onLogout={() => {
        clearToken();
        router.replace("/login");
      }}
    >
      {children}
    </AdminShell>
  );
}

/** The shell's silhouette, so resolving the session does not reflow the page. */
function ShellSkeleton() {
  return (
    <div className="flex min-h-screen bg-paper-2" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading your session</span>
      <div className="hidden w-64 shrink-0 flex-col gap-lg bg-ground p-md lg:flex">
        <span className="skeleton h-8 w-40 opacity-20" />
        <div className="grid gap-2xs">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index} className="skeleton h-8 w-full opacity-15" />
          ))}
        </div>
      </div>
      <div className="min-w-0 flex-1 px-md py-lg sm:px-lg lg:px-2xl lg:py-2xl">
        <div className="mx-auto w-full max-w-[72rem]">
          <span className="skeleton h-7 w-56" />
          <span className="skeleton mt-sm block h-4 w-80" />
          <div className="mt-lg grid gap-md sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <span key={index} className="skeleton h-28 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
