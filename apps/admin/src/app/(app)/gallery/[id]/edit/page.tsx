"use client";

import { useParams } from "next/navigation";
import { RecordEditor } from "@/components/admin/RecordEditor";
import { GalleryForm, type GalleryValues } from "@/components/admin/GalleryForm";

export default function EditGalleryPage() {
  const params = useParams<{ id: string }>();

  return (
    <RecordEditor<GalleryValues & { id: string }>
      resource="gallery"
      id={params.id}
      backHref="/gallery"
      backLabel="Back to Gallery"
      title={(record) => `Edit ${(record.caption || "image")}`}
      description="Changes appear on the public site within a minute."
    >
      {(record) => <GalleryForm initialValues={record} submitLabel="Save changes" />}
    </RecordEditor>
  );
}
