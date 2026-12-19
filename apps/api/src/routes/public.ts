import { Router } from "express";
import { readFile } from "fs/promises";
import path from "path";
import { prisma } from "../db.js";
import { UPLOADS_DIR } from "../storage.js";

export const publicRouter = Router();

publicRouter.get("/health", (_req, res) => {
  res.json({ ok: true });
});

function param(value: string | string[]): string {
  return Array.isArray(value) ? value[0] : value;
}


const GROUP_LABELS = {
  LEADERSHIP: "Leadership",
  ADVISORY_BOARD: "Advisory Board",
  TEAM: "Team",
} as const;

function toPublicPerson(record: {
  slug: string;
  name: string;
  title: string;
  group: keyof typeof GROUP_LABELS;
  bio: string[];
  credentials: string[];
  email: string | null;
  phone: string | null;
  phoneHref: string | null;
  photoUrl: string | null;
}) {
  const credentials = record.credentials.filter(
    (item) => item.trim() && item !== "()" && !/^\(\s*\)$/.test(item.trim())
  );
  return {
    slug: record.slug,
    name: record.name,
    title: record.title,
    group: GROUP_LABELS[record.group],
    bio: record.bio,
    credentials,
    email: record.email,
    phone: record.phone,
    phoneHref: record.phoneHref,
    photoUrl: record.photoUrl,
  };
}

function bodyLooksLikeHtml(body: string) {
  return /<[a-z][\s\S]*>/i.test(body.trim());
}

function toPublicInsight(record: {
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string;
  coverImageUrl: string | null;
  publishedAt: Date | null;
  createdAt: Date;
}) {
  const raw = record.body.trim();
  const html = bodyLooksLikeHtml(raw);
  return {
    slug: record.slug,
    title: record.title,
    category: record.category,
    date: (record.publishedAt ?? record.createdAt).toISOString(),
    summary: record.summary,
    body: html ? raw : raw.split("\n\n").filter(Boolean),
    bodyFormat: html ? ("html" as const) : ("plain" as const),
    coverImageUrl: record.coverImageUrl,
  };
}

publicRouter.get("/health", (_req, res) => {
  res.json({ ok: true });
});

publicRouter.get("/people", async (_req, res) => {
  const records = await prisma.person.findMany({
    orderBy: [{ group: "asc" }, { displayOrder: "asc" }],
  });
  res.json(records.map(toPublicPerson));
});

publicRouter.get("/people/:slug", async (req, res) => {
  const record = await prisma.person.findUnique({
    where: { slug: param(req.params.slug) },
  });
  if (!record) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(toPublicPerson(record));
});

publicRouter.get("/insights", async (_req, res) => {
  const records = await prisma.insight.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  res.json(records.map(toPublicInsight));
});

publicRouter.get("/insights/:slug", async (req, res) => {
  const record = await prisma.insight.findUnique({
    where: { slug: param(req.params.slug) },
  });
  if (!record || !record.published) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(toPublicInsight(record));
});

publicRouter.get("/settings", async (_req, res) => {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  if (!settings) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({
    phone: settings.phone,
    phoneHref: settings.phoneHref,
    email: settings.email,
    address: {
      line1: settings.addressLine1,
      line2: settings.addressLine2,
      city: settings.city,
      postalCode: settings.postalCode,
      country: settings.country,
    },
    hours: settings.hours ?? [],
    social: settings.social ?? {},
    sectorsServed: settings.sectorsServed ?? [],
  });
});

publicRouter.get("/homepage", async (_req, res) => {
  const homepage = await prisma.homepageContent.findUnique({ where: { id: "default" } });
  if (!homepage) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(homepage);
});

publicRouter.get("/metrics", async (_req, res) => {
  const metrics = await prisma.siteMetric.findMany({ orderBy: { displayOrder: "asc" } });
  res.json(metrics.map((m) => ({ key: m.key, label: m.label, value: m.value })));
});

publicRouter.get("/jobs", async (_req, res) => {
  const jobs = await prisma.jobOpening.findMany({
    where: { active: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(
    jobs.map((job) => ({
      slug: job.slug,
      title: job.title,
      type: job.type,
      location: job.location,
      summary: job.summary,
      description: job.description,
    }))
  );
});

publicRouter.get("/testimonials", async (_req, res) => {
  const rows = await prisma.testimonial.findMany({ orderBy: { displayOrder: "asc" } });
  res.json(
    rows.map((row) => ({
      quote: row.quote,
      authorName: row.authorName,
      authorTitle: row.authorTitle,
      photoUrl: row.photoUrl,
      rating: row.rating,
    }))
  );
});

publicRouter.get("/clients", async (_req, res) => {
  const rows = await prisma.client.findMany({ orderBy: { displayOrder: "asc" } });
  res.json(
    rows.map((row) => ({
      name: row.name,
      logoUrl: row.logoUrl,
      websiteUrl: row.websiteUrl,
      sector: row.sector,
      description: row.description,
    }))
  );
});

publicRouter.get("/gallery", async (_req, res) => {
  const rows = await prisma.galleryImage.findMany({ orderBy: { displayOrder: "asc" } });
  res.json(
    rows.map((row) => ({
      imageUrl: row.imageUrl,
      caption: row.caption,
      category: row.category,
    }))
  );
});

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

const SEED_CLIENT_PLACEHOLDER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120" viewBox="0 0 240 120"><rect width="240" height="120" fill="#e8ecec"/><text x="120" y="66" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" fill="#789088">Logo</text></svg>`;

function seedPlaceholderSvg(key: string): string | null {
  if (/^client-placeholder-\d+\.svg$/i.test(key)) return SEED_CLIENT_PLACEHOLDER_SVG;
  if (/^gallery-placeholder-\d+\.svg$/i.test(key)) return SEED_CLIENT_PLACEHOLDER_SVG;
  return null;
}

publicRouter.get("/uploads/:key", async (req, res) => {
  const key = param(req.params.key);
  if (!key || key.includes("/") || key.includes("..")) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  const ext = path.extname(key).toLowerCase();
  const contentType = CONTENT_TYPES[ext];
  if (!contentType) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  try {
    const file = await readFile(path.join(UPLOADS_DIR, key));
    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.send(file);
  } catch {
    const fallback = seedPlaceholderSvg(key);
    if (fallback) {
      res.setHeader("Content-Type", "image/svg+xml");
      res.setHeader("Cache-Control", "public, max-age=300");
      res.send(fallback);
      return;
    }
    res.status(404).json({ error: "Not found" });
  }
});
