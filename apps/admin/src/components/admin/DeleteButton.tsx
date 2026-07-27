"use client";

/**
 * @deprecated Use `DeleteAction` from `@/components/ui/ConfirmDialog`.
 *
 * This is the old `window.confirm`-based delete control. Nothing imports it any
 * more — every list page now uses `DeleteAction`, which renders a real `<dialog>`
 * with a focus trap, names the record being destroyed, shows a pending state, and
 * surfaces failures instead of swallowing them.
 *
 * Kept only so any out-of-tree import keeps compiling. It is now styled with
 * system tokens rather than raw Tailwind reds, so if it does still render
 * somewhere it does not look foreign.
 */
export function DeleteButton({
  confirmText,
  children = "Delete",
}: {
  confirmText: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      onClick={(event) => {
        if (!window.confirm(confirmText)) {
          event.preventDefault();
        }
      }}
      className="inline-flex min-h-8 items-center rounded-card px-xs text-sm font-medium text-danger transition-colors duration-[120ms] ease-out hover:bg-danger-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      {children}
    </button>
  );
}
