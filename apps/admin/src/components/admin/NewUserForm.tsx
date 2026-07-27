"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field, FieldSet, FormActions, INPUT_SIZED, Select } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { useAdminForm } from "@/lib/useAdminForm";

export function NewUserForm() {
  const { action, error, buttonState, pending, cancelHref } = useAdminForm({
    resource: "users",
    transform: (formData) => ({
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      role: formData.get("role"),
    }),
  });

  const [revealed, setRevealed] = useState(false);

  return (
    <form action={action} className="grid gap-xl rounded-card border border-rule bg-paper-3 p-lg">
      <FieldSet
        legend="Account"
        description="The new user signs in with this email and password."
        className="border-t-0 pt-0"
      >
        <div className="grid gap-lg sm:grid-cols-2">
          <Field label="Name" htmlFor="name" required>
            <input id="name" name="name" required autoComplete="off" className={INPUT_SIZED} />
          </Field>

          <Field label="Email" htmlFor="email" required>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="off"
              className={INPUT_SIZED}
            />
          </Field>
        </div>

        <Field
          label="Temporary password"
          htmlFor="password"
          required
          hint="At least 8 characters. Share it over a channel other than email, and ask them to change it after signing in."
        >
          <div className="relative">
            <input
              id="password"
              name="password"
              type={revealed ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              className={`${INPUT_SIZED} pr-[2.5rem]`}
            />
            <button
              type="button"
              onClick={() => setRevealed((value) => !value)}
              aria-label={revealed ? "Hide password" : "Show password"}
              aria-pressed={revealed}
              className="absolute right-2xs top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-card text-ink-3 transition-colors duration-[120ms] ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus"
            >
              <Icon name={revealed ? "eye-off" : "eye"} size={15} />
            </button>
          </div>
        </Field>
      </FieldSet>

      <FieldSet
        legend="Permissions"
        description="Editors cannot create, edit, or remove other admin accounts."
      >
        <Field label="Role" htmlFor="role">
          <Select id="role" name="role" defaultValue="EDITOR">
            <option value="EDITOR">Editor — manage content</option>
            <option value="SUPER_ADMIN">Super admin — full access, including users</option>
          </Select>
        </Field>
      </FieldSet>

      <FormActions error={error}>
        <Button type="submit" state={buttonState}>
          Create user
        </Button>
        <ButtonLink href={cancelHref} variant="secondary">
          Cancel
        </ButtonLink>
        {pending ? (
          <span className="text-xs text-ink-3" aria-live="polite">
            Creating…
          </span>
        ) : null}
      </FormActions>
    </form>
  );
}
