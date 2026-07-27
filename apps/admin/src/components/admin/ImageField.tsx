"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { mediaUrl } from "@/lib/api";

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
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const existing = mediaUrl(currentUrl);
  const preview = objectUrl ?? existing;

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
  }

  function clear() {
    if (inputRef.current) inputRef.current.value = "";
    setObjectUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return null;
    });
    setFileName(null);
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
              className="object-cover"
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

          <p className="mt-2xs text-xs text-ink-3">
            {fileName
              ? fileName
              : hint ??
                (existing
                  ? "Leave empty to keep the current image."
                  : "PNG, JPEG, or WebP.")}
          </p>

          {objectUrl ? (
            <button
              type="button"
              onClick={clear}
              className="mt-xs inline-flex items-center gap-2xs text-xs text-ink-3 transition-colors duration-[120ms] ease-out hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Icon name="close" size={13} />
              Clear selection
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
