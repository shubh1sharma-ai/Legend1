"use client";

import { useRouter } from "next/navigation";
import { useActionState } from "react";
import type { ButtonState } from "@/components/ui/Button";
import { apiFetch } from "./api";

type FormState = { error?: string } | undefined;

/**
 * Submit behaviour shared by every admin form.
 *
 * Each of the nine forms previously repeated the same twenty lines: build the
 * path, pick POST or PUT, call apiFetch, push the list route, catch and stringify
 * the error. Same logic nine times means nine chances for one of them to drift —
 * and two already had, using different error copy for identical failures.
 *
 * `useActionState` gives the pending flag; React keeps the form's own fields
 * uncontrolled, so a failed save preserves everything the user typed instead of
 * resetting the form, which is the behaviour that actually loses people's work.
 */
export function useAdminForm({
  resource,
  id,
  redirectTo,
  asFormData = false,
  transform,
}: {
  /** API segment, e.g. `people` → /api/admin/people. */
  resource: string;
  /** Present for an edit, absent for a create. */
  id?: string;
  /** Where to go after a successful save. Defaults to `/${resource}`. */
  redirectTo?: string;
  /**
   * Send the raw FormData rather than JSON. Required for anything with a file
   * input — the API reads multipart for those endpoints.
   */
  asFormData?: boolean;
  /** Builds the JSON body. Ignored when `asFormData` is true. */
  transform?: (formData: FormData) => unknown;
}) {
  const router = useRouter();
  const destination = redirectTo ?? `/${resource}`;

  const [state, action, pending] = useActionState(
    async (_previous: FormState, formData: FormData): Promise<FormState> => {
      try {
        const path = id ? `/api/admin/${resource}/${id}` : `/api/admin/${resource}`;
        await apiFetch(path, {
          method: id ? "PUT" : "POST",
          body: asFormData ? formData : JSON.stringify(transform?.(formData) ?? {}),
        });
        router.push(destination);
        router.refresh();
        return undefined;
      } catch (cause) {
        return {
          error: cause instanceof Error ? cause.message : "Could not save. Please try again.",
        };
      }
    },
    undefined
  );

  const buttonState: ButtonState = pending ? "loading" : state?.error ? "error" : "idle";

  return { action, pending, error: state?.error ?? null, buttonState, cancelHref: destination };
}

/** Splits a textarea into paragraphs, dropping blank lines. */
export function toLines(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Splits a comma-separated field into trimmed values. */
export function toList(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

/** Reads a numeric field, falling back rather than sending NaN. */
export function toNumber(value: FormDataEntryValue | null, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}
