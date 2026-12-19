import { apiGet, mediaUrl } from "@/lib/api";
import { getSite } from "@/lib/data/site";

export type Client = {
  name: string;
  /** Absent for clients with no logo — the page sets their name as a wordmark. */
  logoUrl: string | null;
  websiteUrl?: string | null;
  sector?: string | null;
  description?: string | null;
};

export async function getClients(): Promise<Client[]> {
  try {
    const rows = await apiGet<Client[]>("/api/clients");
    return rows.map((c) => ({
      ...c,
      // DB stores `/api/uploads/...` or a Blob HTTPS URL — always absolutise for the web app.
      logoUrl: mediaUrl(c.logoUrl),
    }));
  } catch {
    return [];
  }
}

export async function getSectorsServed(): Promise<string[]> {
  const site = await getSite();
  return site.sectorsServed;
}
