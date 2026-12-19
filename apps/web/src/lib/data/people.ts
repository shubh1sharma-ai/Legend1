import { apiGet, apiGetOrNull, mediaUrl } from "@/lib/api";

export type PersonGroup = "Leadership" | "Advisory Board" | "Team";

export type Person = {
  slug: string;
  name: string;
  title: string;
  group: PersonGroup;
  bio: string[];
  credentials?: string[];
  email?: string | null;
  phone?: string | null;
  phoneHref?: string | null;
  photoUrl?: string | null;
};

export const personGroups: PersonGroup[] = [
  "Leadership",
  "Advisory Board",
  "Team",
];

export async function getPeople(): Promise<Person[]> {
  try {
    const people = await apiGet<Person[]>("/api/people");
    return people.map((p) => ({ ...p, photoUrl: mediaUrl(p.photoUrl) }));
  } catch {
    return [];
  }
}

export async function getPerson(slug: string): Promise<Person | null> {
  const person = await apiGetOrNull<Person>(`/api/people/${slug}`);
  if (!person) return null;
  return { ...person, photoUrl: mediaUrl(person.photoUrl) };
}
