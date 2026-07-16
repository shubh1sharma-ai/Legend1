"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { apiFetch, mediaUrl } from "@/lib/api";

type Row = {
  id: string;
  imageUrl: string;
  caption: string | null;
  category: string | null;
};

export default function GalleryAdminPage() {
  const [rows, setRows] = useState<Row[]>([]);

  async function load() {
    setRows(await apiFetch<Row[]>("/api/admin/gallery"));
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function onDelete(id: string) {
    await apiFetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-navy-950">Gallery</h1>
        <Link
          href="/gallery/new"
          className="rounded-sm bg-brass-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brass-400"
        >
          Upload image
        </Link>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => {
          const src = mediaUrl(row.imageUrl);
          return (
            <div key={row.id} className="overflow-hidden rounded-sm border border-line bg-white">
              <div className="relative aspect-[4/3] bg-navy-950/5">
                {src ? (
                  <Image src={src} alt={row.caption ?? ""} fill className="object-cover" unoptimized />
                ) : null}
              </div>
              <div className="flex items-center justify-between gap-3 px-3 py-3 text-sm">
                <div>
                  <p className="font-medium text-navy-950">{row.caption || "Untitled"}</p>
                  <p className="text-xs text-ink/50">{row.category || "—"}</p>
                </div>
                <div className="flex gap-3">
                  <Link href={`/gallery/${row.id}/edit`} className="font-semibold text-navy-950 hover:text-brass-500">
                    Edit
                  </Link>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      onDelete(row.id);
                    }}
                  >
                    <DeleteButton confirmText="Delete this image?" />
                  </form>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {rows.length === 0 ? <p className="mt-8 text-sm text-ink/50">No gallery images yet.</p> : null}
    </div>
  );
}
