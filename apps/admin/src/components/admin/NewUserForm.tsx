"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";

const INPUT_CLASS =
  "w-full rounded-sm border border-line px-3 py-2 text-sm text-ink focus:border-brass-500 focus:outline-none";

type FormState = { error?: string } | undefined;

export function NewUserForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      try {
        await apiFetch("/api/admin/users", {
          method: "POST",
          body: JSON.stringify({
            name: formData.get("name"),
            email: formData.get("email"),
            password: formData.get("password"),
            role: formData.get("role"),
          }),
        });
        router.push("/users");
        return undefined;
      } catch (err) {
        return { error: err instanceof Error ? err.message : "Create failed" };
      }
    },
    undefined
  );

  return (
    <form action={formAction} className="mt-8 max-w-md space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-ink/80">Name</label>
        <input id="name" name="name" required className={`mt-1 ${INPUT_CLASS}`} />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-ink/80">Email</label>
        <input id="email" name="email" type="email" required className={`mt-1 ${INPUT_CLASS}`} />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-ink/80">Temporary password</label>
        <input id="password" name="password" type="password" required minLength={8} className={`mt-1 ${INPUT_CLASS}`} />
      </div>
      <div>
        <label htmlFor="role" className="block text-sm font-medium text-ink/80">Role</label>
        <select id="role" name="role" defaultValue="EDITOR" className={`mt-1 ${INPUT_CLASS}`}>
          <option value="EDITOR">Editor — manage people &amp; insights</option>
          <option value="SUPER_ADMIN">Super Admin — full access</option>
        </select>
      </div>
      {state?.error ? (
        <p className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-sm bg-brass-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brass-400 disabled:opacity-60"
      >
        {pending ? "Creating…" : "Create user"}
      </button>
    </form>
  );
}
