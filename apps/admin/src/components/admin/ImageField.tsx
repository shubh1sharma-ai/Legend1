"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { mediaUrl } from "@/lib/api";

/**
 * Name of the companion flag the API reads to clear a stored image.
 *
 * Derived from the file field rather than a fixed `remove` so a form could carry
 * two image fields without them fighting over one flag: `photo` → `removePhoto`.
 */
export function removeFlagName(name: string) {
  return `remove${name.charAt(0).toUpperCase()}${name.slice(1)}`;
}

/**
 * File input with a live preview.
 *
 * Every image field in the panel previously rendered a bare `<input type=file>`
 * — no preview of the selected file, and on an edit form only a thumbnail of the
 * *existing* image, so you could not tell whether the right file had been picked
 * until after saving.
 *
 * The preview is an object URL, revoked when it is replaced or the component
 * unmounts. Without that, every file the user cycles through leaks for the
 * lifetime of the page.
 *
 * An empty file input means "keep what is stored", which left no way to get back
 * to *no* image once one had been uploaded — the only route was deleting the
 * whole record and retyping it. Removal is therefore an explicit flag rather
 * than an absence: marking it posts `remove<Field>` alongside the empty input,
 * and the API clears the column and deletes the stored file. The flag is a
 * hidden input mounted only while removal is marked, so an untouched form sends
 * exactly what it always did.
 */
export function ImageField({
  name,
  currentUrl,
  required = false,
  accept = "image/*",
  aspect = "4 / 3",
  previewWidth = "w-40",
  label,
  hint,
  allowRemove = true,
  removeHint,
}: {
  name: string;
  currentUrl?: string | null;
  required?: boolean;
  accept?: string;
  aspect?: string;
  /** Tailwind width class for the preview box. */
  previewWidth?: string;
  label?: string;
  hint?: string;
  /**
   * Whether the stored image may be cleared. False only where the image *is* the
   * record and removing it would leave an empty row — the gallery.
   */
  allowRemove?: boolean;
  /** Replaces the default copy describing what the record looks like with no image. */
  removeHint?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [removing, setRemoving] = useState(false);

  const existing = mediaUrl(currentUrl);
  const preview = objectUrl ?? existing;
  const canRemove = allowRemove && Boolean(existing);
  /** Removal is moot once a replacement is picked — the new file wins either way. */
  const markedForRemoval = canRemove && removing && !objectUrl;

  // Revoke on unmount. The replace path revokes eagerly in onChange.
  useEffect(() => {
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [objectUrl]);

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setObjectUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return file ? URL.createObjectURL(file) : null;
    });
    setFileName(file?.name ?? null);
    // Uploading a replacement is the clearer intent of the two.
    if (file) setRemoving(false);
  }

  function clear() {
    if (inputRef.current) inputRef.current.value = "";
    setObjectUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return null;
    });
    setFileName(null);
  }

  /** Dropping the pending file too, so "remove" cannot mean two things at once. */
  function markForRemoval() {
    clear();
    setRemoving(true);
  }

  const resolvedLabel = label ?? (existing ? "Replace image" : "Image");

  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2xs block text-xs font-medium tracking-[0.01em] text-ink"
      >
        {resolvedLabel}
        {required ? (
          <span className="ml-2xs text-accent-deep" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      <div className="flex flex-wrap items-start gap-md">
        <div
          style={{ aspectRatio: aspect }}
          className={`relative shrink-0 overflow-hidden rounded-card border border-rule bg-paper-2 ${previewWidth}`}
        >
          {preview ? (
            <Image
              src={preview}
              alt=""
              fill
              unoptimized
              sizes="10rem"
              // Still shown while marked for removal, greyed back: you need to
              // see which image you are about to lose.
              className={`object-cover transition-[filter,opacity] duration-[120ms] ease-out ${
                markedForRemoval ? "opacity-30 grayscale" : ""
              }`}
            />
          ) : (
            <span className="grid h-full w-full place-items-center text-ink-3">
              <Icon name="image" size={20} />
            </span>
          )}

          {objectUrl ? (
            <span className="absolute inset-x-0 bottom-0 bg-accent px-xs py-3xs text-center font-outlier text-xs text-accent-ink">
              New
            </span>
          ) : markedForRemoval ? (
            <span className="absolute inset-x-0 bottom-0 bg-danger px-xs py-3xs text-center font-outlier text-xs text-paper-3">
              Removing
            </span>
          ) : null}
        </div>

        <div className="min-w-0 flex-1">
          <input
            ref={inputRef}
            id={name}
            name={name}
            type="file"
            accept={accept}
            required={required && !existing}
            onChange={onChange}
            className="block w-full cursor-pointer rounded-input border border-rule-strong bg-paper-3 text-sm text-ink-2 transition-colors duration-[120ms] ease-out file:mr-sm file:cursor-pointer file:border-0 file:border-r file:border-rule file:bg-paper-2 file:px-sm file:py-xs file:text-sm file:font-medium file:text-ink hover:border-ink-3 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus"
          />

          {/* One element rather than a branch per state: a live region that is
              swapped out is not reliably announced. */}
          <p
            aria-live="polite"
            className={`mt-2xs text-xs ${markedForRemoval ? "text-danger" : "text-ink-3"}`}
          >
            {markedForRemoval
              ? `The current image will be removed when you save.${
                  removeHint ? ` ${removeHint}` : ""
                }`
              : fileName ??
                hint ??
                (existing
                  ? "Leave empty to keep the current image."
                  : "PNG, JPEG, or WebP.")}
          </p>
          <p className="mt-2xs text-xs text-ink-3">
            The public website picks up new images within about 60 seconds after you save.
          </p>

          {/* Only present while marked, so an untouched form posts nothing extra. */}
          {markedForRemoval ? (
            <input type="hidden" name={removeFlagName(name)} value="on" />
          ) : null}

          <div className="mt-xs flex flex-wrap items-center gap-md">
            {objectUrl ? (
              <button
                type="button"
                onClick={clear}
                className="inline-flex items-center gap-2xs text-xs text-ink-3 transition-colors duration-[120ms] ease-out hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <Icon name="close" size={13} />
                Clear selection
              </button>
            ) : null}

            {canRemove && !objectUrl ? (
              markedForRemoval ? (
                <button
                  type="button"
                  onClick={() => setRemoving(false)}
                  className="inline-flex items-center gap-2xs text-xs text-ink-2 transition-colors duration-[120ms] ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <Icon name="check" size={13} />
                  Keep current image
                </button>
              ) : (
                <button
                  type="button"
                  onClick={markForRemoval}
                  className="inline-flex items-center gap-2xs text-xs text-ink-3 transition-colors duration-[120ms] ease-out hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <Icon name="trash" size={13} />
                  Remove image
                </button>
              )
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
