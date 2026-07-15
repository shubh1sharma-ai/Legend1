import "server-only";
import { prisma } from "@/lib/db";
import type { Insight as DbInsight } from "@/generated/prisma/client";

export type Insight = {
  slug: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  body: string[];
  coverImageUrl?: string | null;
};

function toInsight(record: DbInsight): Insight {
  return {
    slug: record.slug,
    title: record.title,
    category: record.category,
    date: (record.publishedAt ?? record.createdAt).toISOString(),
    summary: record.summary,
    body: record.body.split("\n\n").filter(Boolean),
    coverImageUrl: record.coverImageUrl,
  };
}

export async function getInsights(): Promise<Insight[]> {
  const records = await prisma.insight.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return records.map(toInsight);
}

export async function getInsight(slug: string): Promise<Insight | null> {
  const record = await prisma.insight.findUnique({ where: { slug } });
  if (!record || !record.published) return null;
  return toInsight(record);
}
