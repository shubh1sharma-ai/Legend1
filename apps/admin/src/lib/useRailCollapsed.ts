"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Whether the admin side-rail is collapsed, persisted across sessions.
 *
 * `useSyncExternalStore` rather than `useState` + `useEffect`: localStorage is
 * external state, and this is the hook React provides for exactly that. It gives
 * a server snapshot (always expanded) separate from the client snapshot, so
 * hydration matches without `suppressHydrationWarning` and without the
 * synchronous setState-in-effect that a read-on-mount would need.
 *
 * The `storage` subscription means opening the panel in two tabs keeps them in
 * step, which the previous implementation could not do.
 */
const KEY = "ils_admin_rail_collapsed";

// Module-level so every hook instance shares one value and one notify list —
// getSnapshot must return a referentially stable result or React loops.
let snapshot = false;
let hydrated = false;
const listeners = new Set<() => void>();

function read(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    // Private-mode Safari and some embedded webviews throw on access.
    return false;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  if (!hydrated) {
    hydrated = true;
    snapshot = read();
  }
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== KEY) return;
    const next = read();
    if (next === snapshot) return;
    snapshot = next;
    emit();
  };

  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => snapshot;
const getServerSnapshot = () => false;

export function useRailCollapsed(): [boolean, () => void] {
  const collapsed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback(() => {
    snapshot = !snapshot;
    try {
      window.localStorage.setItem(KEY, snapshot ? "1" : "0");
    } catch {
      // Preference simply won't persist; the toggle still works this session.
    }
    emit();
  }, []);

  return [collapsed, toggle];
}
