import "server-only";
import { prisma } from "@/lib/db";
import type { PersonGroup as DbPersonGroup, Person as DbPerson } from "@/generated/prisma/client";

export type PersonGroup = "Leadership" | "Advisory Board" | "Team";

export type Person = {
  slug: string;
  name: string;
  title: string;
  group: PersonGroup;
  bio: string[];
  credentials?: string[];
  photoUrl?: string | null;
};

const GROUP_LABELS: Record<DbPersonGroup, PersonGroup> = {
  LEADERSHIP: "Leadership",
  ADVISORY_BOARD: "Advisory Board",
  TEAM: "Team",
};

// Display order for grouping on /people — matches the firm's org chart, not
// alphabetical.
export const personGroups: PersonGroup[] = ["Leadership", "Advisory Board", "Team"];

function toPerson(record: DbPerson): Person {
  return {
    slug: record.slug,
    name: record.name,
    title: record.title,
    group: GROUP_LABELS[record.group],
    bio: record.bio,
    credentials: record.credentials,
    photoUrl: record.photoUrl,
  };
}

export async function getPeople(): Promise<Person[]> {
  const records = await prisma.person.findMany({
    orderBy: [{ group: "asc" }, { displayOrder: "asc" }],
  });
  return records.map(toPerson);
}

export async function getPerson(slug: string): Promise<Person | null> {
  const record = await prisma.person.findUnique({ where: { slug } });
  return record ? toPerson(record) : null;
}
