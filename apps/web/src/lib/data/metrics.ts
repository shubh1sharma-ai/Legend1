import { apiGet } from "@/lib/api";

export type SiteMetric = {
  key: string;
  label: string;
  value: string;
};

export async function getMetrics(): Promise<SiteMetric[]> {
  try {
    return await apiGet<SiteMetric[]>("/api/metrics");
  } catch {
    return [];
  }
}
