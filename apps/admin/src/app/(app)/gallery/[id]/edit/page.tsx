"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { GalleryForm, type GalleryValues } from "@/components/admin/GalleryForm";
import { apiFetch } from "@/lib/api";

export default function EditGalleryPage() {
  const params = useParams<{ id: string }>();
  const [row, setRow] = useState<GalleryValues | null>(null);

  useEffect(() => {
    apiFetch<GalleryValues>(`/api/admin/gallery/${params.id}`).then(setRow).catch(console.error);
  }, [params.id]);

  if (!row) return <p className="text-sm text-ink/50">Loading…</p>;

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Edit gallery image</h1>
      <GalleryForm initialValues={row} submitLabel="Save changes" />
    </div>
  );
}
