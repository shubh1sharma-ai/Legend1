import { apiGet } from "@/lib/api";

export type Testimonial = {
  quote: string;
  authorName: string;
  authorTitle: string | null;
  photoUrl?: string | null;
  rating?: number | null;
};

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    return await apiGet<Testimonial[]>("/api/testimonials");
  } catch {
    return [];
  }
}
