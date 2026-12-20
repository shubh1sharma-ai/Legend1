"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, type ButtonState } from "@/components/ui/Button";
import { Field, INPUT_SIZED } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { apiFetch, setToken } from "@/lib/api";

/**
 * Sign-in.
 *
 * Kept as a single centred card — this is the one screen where centring is
 * right, because there is exactly one thing to do.
 *
 * The password field gets a reveal toggle. Admin passwords are long and typed on
 * phones; forcing a blind retype after every typo is the kind of small hostility
 * that makes people pick weaker passwords.
 */
export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [state, setState] = useState<ButtonState>("idle");
  const [revealed, setRevealed] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setError(null);

    const form = new FormData(event.currentTarget);
    try {
      const data = await apiFetch<{ token: string }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      setToken(data.token);
      // Stay in the loading state through the navigation — flipping back to idle
      // first makes the button flash as if the submit had been cancelled.
      router.replace("/");
    } catch (err) {
      setState("error");
      const raw = err instanceof Error ? err.message : "Login failed";
      const hint =
        raw === "Failed to fetch"
          ? "Cannot reach the API (CORS or wrong NEXT_PUBLIC_API_URL). Use https://legend1-ck7y.vercel.app, open API /api/health in the browser, then hard-refresh."
          : raw === "Invalid email or password."
            ? "Invalid email or password. The password must match ADMIN_SEED_PASSWORD on the API (Vercel → legend1-phi → Environment Variables). After changing it, run db:seed against production Neon to update the database."
            : raw;
      setError(hint);
      window.setTimeout(() => setState("idle"), 1200);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-ground px-lg py-2xl">
      <div className="w-full max-w-[24rem]">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/logo.png"
            alt=""
            width={48}
            height={51}
            priority
            className="h-12 w-auto"
          />
          <h1 className="mt-md font-display text-xl !text-on-ground opsz-display-s">
            Indo Legal Services
          </h1>
          <p className="mt-2xs font-outlier text-xs uppercase tracking-[0.16em] text-accent-lift">
            Content administration
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="mt-xl rounded-card border border-rule bg-paper-3 p-lg"
        >
          <div className="grid gap-md">
            <Field label="Email" htmlFor="email" required>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoFocus
                aria-invalid={error ? true : undefined}
                className={INPUT_SIZED}
              />
            </Field>

            <Field label="Password" htmlFor="password" required>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={revealed ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  aria-invalid={error ? true : undefined}
                  className={`${INPUT_SIZED} pr-[2.5rem]`}
                />
                <button
                  type="button"
                  onClick={() => setRevealed((value) => !value)}
                  aria-label={revealed ? "Hide password" : "Show password"}
                  aria-pressed={revealed}
                  className="absolute right-2xs top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-card text-ink-3 transition-colors duration-[120ms] ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus"
                >
                  <Icon name={revealed ? "eye-off" : "eye"} size={16} />
                </button>
              </div>
            </Field>
          </div>

          {error ? (
            <p
              role="alert"
              className="mt-md flex items-start gap-2xs rounded-card border border-danger/25 bg-danger-soft px-sm py-xs text-xs text-danger"
            >
              <span className="mt-[1px] shrink-0">
                <Icon name="alert-triangle" size={13} />
              </span>
              {error}
            </p>
          ) : null}

          <Button type="submit" size="lg" state={state} className="mt-lg w-full">
            Sign in
          </Button>
        </form>

        <p className="mt-md text-center text-xs text-on-ground-2/70">
          Authorised users only. All activity is associated with your account.
        </p>
      </div>
    </div>
  );
}
