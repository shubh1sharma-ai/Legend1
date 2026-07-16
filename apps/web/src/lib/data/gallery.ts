import { apiGet } from "@/lib/api";

export type GalleryImage = {
  imageUrl: string;
  caption: string | null;
  category: string | null;
};

export async function getGalleryImages(): Promise<GalleryImage[]> {
  try {
    return await apiGet<GalleryImage[]>("/api/gallery");
  } catch {
    return [];
  }
}
