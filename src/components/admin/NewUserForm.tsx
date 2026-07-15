"use client";

import { useActionState } from "react";
import { createAdminUser } from "@/app/admin/(dashboard)/users/actions";

const INPUT_CLASS =
  "w-full rounded-sm border border-line px-3 py-2 text-sm text-ink focus:border-brass-500 focus:outline-none";

export function NewUserForm() {
  const [state, formAction, pending] = useActionState(createAdminUser, undefined);

  return (
    <form action={formAction} className="mt-8 max-w-md space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-ink/80">
          Name
        </label>
        <input id="name" name="name" required className={`mt-1 ${INPUT_CLASS}`} />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-ink/80">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className={`mt-1 ${INPUT_CLASS}`}
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-ink/80">
          Temporary password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          className={`mt-1 ${INPUT_CLASS}`}
        />
        <p className="mt-1 text-xs text-ink/50">At least 8 characters.</p>
      </div>

      <div>
        <label htmlFor="role" className="block text-sm font-medium text-ink/80">
          Role
        </label>
        <select id="role" name="role" defaultValue="EDITOR" className={`mt-1 ${INPUT_CLASS}`}>
          <option value="EDITOR">Editor — manage people &amp; insights</option>
          <option value="SUPER_ADMIN">Super Admin — full access</option>
        </select>
      </div>

      {state?.error ? (
        <p className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-sm bg-brass-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brass-400 disabled:opacity-60"
      >
        {pending ? "Creating…" : "Create user"}
      </button>
    </form>
  );
}
