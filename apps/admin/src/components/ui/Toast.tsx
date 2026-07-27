"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Icon, type IconName } from "./Icon";

/**
 * Toasts, used sparingly.
 *
 * design.md's stance is *silent success*: a save that worked should show the
 * saved state, not celebrate. So a toast fires only when the result is something
 * the user cannot otherwise see — a delete that removed a row they are no longer
 * looking at, an upload that failed, a session that expired.
 *
 * Politeness is chosen by tone: errors go out on an assertive live region so a
 * screen-reader user is interrupted, everything else is polite.
 */

type Tone = "success" | "error" | "info";

type Toast = { id: number; tone: Tone; message: string };

type ToastApi = {
  success: (message: string) => void;
  error: (message: string) => void;
  info: (message: string) => void;
};

const ToastContext = createContext<ToastApi | null>(null);

const ICONS: Record<Tone, IconName> = {
  success: "check",
  error: "alert-triangle",
  info: "info",
};

const TONES: Record<Tone, string> = {
  success: "border-success/30 bg-success-soft text-success",
  error: "border-danger/30 bg-danger-soft text-danger",
  info: "border-rule bg-paper-3 text-ink-2",
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    (tone: Tone, message: string) => {
      // Date.now collides when two fire in the same tick; the random suffix is
      // only ever used as a React key, never persisted.
      const id = Date.now() + Math.random();
      setToasts((current) => [...current, { id, tone, message }]);
      // Errors stay longer — they usually need reading twice.
      window.setTimeout(() => dismiss(id), tone === "error" ? 7000 : 4000);
    },
    [dismiss]
  );

  const api = useMemo<ToastApi>(
    () => ({
      success: (message) => push("success", message),
      error: (message) => push("error", message),
      info: (message) => push("info", message),
    }),
    [push]
  );

  return (
    <ToastContext.Provider value={api}>
      {children}

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-toast flex flex-col items-center gap-xs p-lg sm:items-end">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role={toast.tone === "error" ? "alert" : "status"}
            aria-live={toast.tone === "error" ? "assertive" : "polite"}
            className={`toast-enter pointer-events-auto flex w-full max-w-[26rem] items-start gap-sm rounded-card border px-md py-sm shadow-raised ${TONES[toast.tone]}`}
          >
            <span className="mt-[1px] shrink-0">
              <Icon name={ICONS[toast.tone]} size={16} />
            </span>
            <p className="min-w-0 flex-1 text-pretty text-sm">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismiss(toast.id)}
              aria-label="Dismiss"
              className="-mr-2xs -mt-2xs shrink-0 rounded-card p-2xs opacity-60 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus"
            >
              <Icon name="close" size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/**
 * Returns a no-op API when there is no provider, so a component can call
 * `toast.error(...)` without knowing whether it is mounted inside the shell.
 */
const NOOP: ToastApi = { success: () => {}, error: () => {}, info: () => {} };

export function useToast(): ToastApi {
  return useContext(ToastContext) ?? NOOP;
}
