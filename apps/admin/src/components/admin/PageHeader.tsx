import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

/**
 * The head of every admin page: optional back link, title, description, actions.
 *
 * The back link matters more than it looks. Edit forms are two levels deep
 * (`/people/[id]/edit`) and the previous build gave no way out of them except
 * the browser button or the sidebar, which discards an in-progress edit without
 * warning.
 */
export function PageHeader({
  title,
  description,
  backHref,
  backLabel,
  actions,
}: {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-lg">
      {backHref ? (
        <Link
          href={backHref}
          className="mb-sm inline-flex items-center gap-2xs text-xs text-ink-3 transition-colors duration-[120ms] ease-out hover:text-accent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <Icon name="arrow-left" size={14} />
          {backLabel ?? "Back"}
        </Link>
      ) : null}

      <div className="flex flex-wrap items-start justify-between gap-md">
        <div className="min-w-0">
          <h1 className="text-xl opsz-display-s">{title}</h1>
          {description ? (
            <p className="mt-2xs max-w-[72ch] text-pretty text-sm text-ink-3">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-sm">{actions}</div>
        ) : null}
      </div>
    </div>
  );
}
