import { apiGet, apiGetOrNull, mediaUrl } from "@/lib/api";

export type Insight = {
  slug: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  body: string[] | string;
  bodyFormat?: "plain" | "html";
  coverImageUrl?: string | null;
};

export async function getInsights(): Promise<Insight[]> {
  try {
    const insights = await apiGet<Insight[]>("/api/insights");
    return insights.map((i) => ({
      ...i,
      coverImageUrl: mediaUrl(i.coverImageUrl),
    }));
  } catch {
    return [];
  }
}

export async function getInsight(slug: string): Promise<Insight | null> {
  const insight = await apiGetOrNull<Insight>(`/api/insights/${slug}`);
  if (!insight) return null;
  return { ...insight, coverImageUrl: mediaUrl(insight.coverImageUrl) };
}
