import { apiGet } from "@/lib/api";

export type Opening = {
  slug: string;
  title: string;
  type: string;
  location: string;
  summary: string;
  description?: string | null;
};

export async function getOpenings(): Promise<Opening[]> {
  try {
    return await apiGet<Opening[]>("/api/jobs");
  } catch {
    return [];
  }
}
