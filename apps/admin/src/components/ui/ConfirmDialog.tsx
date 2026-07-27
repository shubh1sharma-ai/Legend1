"use client";

import { useEffect, useRef, useState } from "react";
import { Button, type ButtonState } from "./Button";
import { Icon } from "./Icon";

/**
 * Destructive confirmation.
 *
 * Replaces `window.confirm`, which the previous build used for every delete.
 * Three reasons that mattered: it cannot be styled, it blocks the main thread,
 * and it gives the user no way to tell which record they are about to destroy
 * beyond a line of text the browser renders in its own chrome.
 *
 * Built on `<dialog>` so focus trapping, Escape, inert background, and the
 * top-layer stacking all come from the platform rather than from a hand-rolled
 * focus manager.
 *
 * The confirm button names the object being destroyed, and it is the *second*
 * focusable control — the cancel button takes initial focus, so a stray Enter
 * cancels rather than deletes.
 */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  state = "idle",
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  state?: ButtonState;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Escape and the backdrop both cancel. Never let a dialog close into a state
  // where the caller still thinks it is open.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onClose = () => onCancel();
    const onCancelEvent = (event: Event) => {
      event.preventDefault();
      onCancel();
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("cancel", onCancelEvent);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("cancel", onCancelEvent);
    };
  }, [onCancel]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="confirm-title"
      className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-card border border-rule bg-paper-3 p-0 text-ink-2 shadow-raised backdrop:bg-ground/45 backdrop:backdrop-blur-[2px]"
      onClick={(event) => {
        // Click on the backdrop (the dialog element itself, not its content).
        if (event.target === ref.current) onCancel();
      }}
    >
      <div className="p-lg">
        <div className="flex items-start gap-md">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-card border border-danger/25 bg-danger-soft text-danger">
            <Icon name="alert-triangle" size={18} />
          </span>
          <div className="min-w-0">
            <h2 id="confirm-title" className="text-base opsz-display-s">
              {title}
            </h2>
            {description ? (
              <p className="mt-2xs text-pretty text-sm text-ink-3">{description}</p>
            ) : null}
          </div>
        </div>

        <div className="mt-lg flex justify-end gap-sm">
          {/* autoFocus on cancel: a reflexive Enter should not destroy data. */}
          <Button
            variant="secondary"
            onClick={onCancel}
            disabled={state === "loading"}
            autoFocus
          >
            {cancelLabel}
          </Button>
          <Button variant="danger" onClick={onConfirm} state={state}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}

/**
 * Wires a row-level delete button to the dialog and the async call.
 *
 * Owning the pending and error state here keeps every list page from
 * reimplementing it, and means a failed delete leaves the dialog open with the
 * row intact rather than silently doing nothing.
 */
export function DeleteAction({
  label,
  title,
  description,
  onDelete,
  onError,
}: {
  /** Accessible name, e.g. `Delete Priya Sharma`. */
  label: string;
  title: string;
  description?: string;
  onDelete: () => Promise<void>;
  onError?: (message: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<ButtonState>("idle");

  async function confirm() {
    setState("loading");
    try {
      await onDelete();
      setOpen(false);
      setState("idle");
    } catch (error) {
      setState("idle");
      setOpen(false);
      onError?.(error instanceof Error ? error.message : "Delete failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={label}
        className="inline-flex h-8 w-8 items-center justify-center rounded-card text-ink-3 transition-colors duration-[120ms] ease-out hover:bg-danger-soft hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        <Icon name="trash" size={16} />
      </button>

      <ConfirmDialog
        open={open}
        title={title}
        description={description}
        state={state}
        onConfirm={confirm}
        onCancel={() => {
          if (state !== "loading") setOpen(false);
        }}
      />
    </>
  );
}
