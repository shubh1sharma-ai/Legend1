import { GalleryForm } from "@/components/admin/GalleryForm";

export default function NewGalleryPage() {
  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Upload image</h1>
      <GalleryForm submitLabel="Upload" />
    </div>
  );
}
