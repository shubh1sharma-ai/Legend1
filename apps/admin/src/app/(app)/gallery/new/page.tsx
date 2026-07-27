import { PageHeader } from "@/components/admin/PageHeader";
import { GalleryForm } from "@/components/admin/GalleryForm";

export default function NewGalleryPage() {
  return (
    <>
      <PageHeader
        title="Upload image"
        description="Add a photograph to the public Gallery page."
        backHref="/gallery"
        backLabel="Back to Gallery"
      />
      <GalleryForm submitLabel="Create image" />
    </>
  );
}
