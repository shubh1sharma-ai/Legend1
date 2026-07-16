import { apiGet } from "@/lib/api";
import { getSite } from "@/lib/data/site";

export type Client = {
  name: string;
  logoUrl: string;
  websiteUrl?: string | null;
  sector?: string | null;
  description?: string | null;
};

export async function getClients(): Promise<Client[]> {
  try {
    return await apiGet<Client[]>("/api/clients");
  } catch {
    return [];
  }
}

export async function getSectorsServed(): Promise<string[]> {
  const site = await getSite();
  return site.sectorsServed;
}
