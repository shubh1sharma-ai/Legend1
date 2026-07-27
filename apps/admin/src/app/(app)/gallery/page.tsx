"use client";

import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { DeleteAction } from "@/components/ui/ConfirmDialog";
import { Icon } from "@/components/ui/Icon";
import { Badge, EmptyState, ErrorState, Panel, Skeleton } from "@/components/ui/Panel";
import { useToast } from "@/components/ui/Toast";
import { apiFetch, mediaUrl } from "@/lib/api";
import { useCollection } from "@/lib/useCollection";

type Row = {
  id: string;
  imageUrl: string;
  caption: string | null;
  category: string | null;
  displayOrder: number;
};

/**
 * Gallery is the one collection that gets a grid instead of the shared table.
 *
 * A table of filenames is the wrong tool for images — the previous build listed
 * them as text rows, so the only way to tell which photograph you were deleting
 * was to remember the caption. Thumbnails make that obvious at a glance.
 */
export default function AdminGalleryPage() {
  const { data, status, error, reload } = useCollection<Row>("/api/admin/gallery");
  const toast = useToast();

  const ordered = [...data].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <>
      <PageHeader
        title="Gallery"
        description="Photographs for the public Gallery page. Display order controls the sequence; lower numbers come first."
        actions={
          <ButtonLink href="/gallery/new" icon="upload">
            Upload image
          </ButtonLink>
        }
      />

      {status === "loading" ? (
        <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="aspect-[4/3] w-full" />
          ))}
        </div>
      ) : status === "error" ? (
        <Panel padded={false}>
          <ErrorState message={error ?? "Could not load the gallery."} onRetry={reload} />
        </Panel>
      ) : ordered.length === 0 ? (
        <Panel padded={false}>
          <EmptyState
            icon="image"
            title="No images yet"
            description="Until you upload photographs, the public Gallery page shows labelled placeholder slots."
            action={
              <ButtonLink href="/gallery/new" icon="upload">
                Upload image
              </ButtonLink>
            }
          />
        </Panel>
      ) : (
        <ul className="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
          {ordered.map((row) => {
            const src = mediaUrl(row.imageUrl);
            return (
              <li
                key={row.id}
                className="group overflow-hidden rounded-card border border-rule bg-paper-3"
              >
                <div className="relative aspect-[4/3] w-full bg-paper-2">
                  {src ? (
                    <Image
                      src={src}
                      alt={row.caption ?? ""}
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <span className="grid h-full w-full place-items-center text-ink-3">
                      <Icon name="image" size={22} />
                    </span>
                  )}

                  <span className="absolute left-xs top-xs">
                    <Badge>#{row.displayOrder}</Badge>
                  </span>
                </div>

                <div className="flex items-start gap-sm border-t border-rule px-md py-sm">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-ink">
                      {row.caption || <span className="text-ink-3">No caption</span>}
                    </p>
                    {row.category ? (
                      <p className="mt-3xs truncate font-outlier text-xs uppercase tracking-[0.12em] text-ink-3">
                        {row.category}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex shrink-0 items-center gap-2xs">
                    <Link
                      href={`/gallery/${row.id}/edit`}
                      aria-label={`Edit ${row.caption ?? "image"}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-card text-ink-3 transition-colors duration-[120ms] ease-out hover:bg-paper-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      <Icon name="pencil" size={16} />
                    </Link>
                    <DeleteAction
                      label={`Delete ${row.caption ?? "image"}`}
                      title="Delete this image?"
                      description={
                        row.caption
                          ? `“${row.caption}” will be removed from the public Gallery page.`
                          : "The image will be removed from the public Gallery page."
                      }
                      onError={toast.error}
                      onDelete={async () => {
                        await apiFetch(`/api/admin/gallery/${row.id}`, { method: "DELETE" });
                        toast.success("Image deleted.");
                        reload();
                      }}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
