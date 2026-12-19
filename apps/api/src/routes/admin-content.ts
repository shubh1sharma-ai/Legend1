import { Router } from "express";
import multer from "multer";
import { prisma } from "../db.js";
import { storage } from "../storage.js";

export const contentAdminRouter = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
});

function param(value: string | string[]): string {
  return Array.isArray(value) ? value[0] : value;
}

function asBool(value: unknown) {
  return value === "on" || value === "true" || value === true;
}

function parseJsonField(value: unknown, fallback: unknown) {
  if (value == null || value === "") return fallback;
  if (typeof value === "object") return value;
  try {
    return JSON.parse(String(value));
  } catch {
    return fallback;
  }
}

async function saveUpload(file: Express.Multer.File) {
  const saved = await storage.save({
    buffer: file.buffer,
    filename: file.originalname,
    contentType: file.mimetype,
  });
  return saved.url;
}

async function deleteStoredUrl(url: string | null | undefined) {
  if (!url) return;
  await storage.delete(url);
}

// --- Dashboard extras (merged by caller if needed) ---
contentAdminRouter.get("/content-counts", async (_req, res) => {
  const [jobs, testimonials, clients, gallery, metrics] = await Promise.all([
    prisma.jobOpening.count(),
    prisma.testimonial.count(),
    prisma.client.count(),
    prisma.galleryImage.count(),
    prisma.siteMetric.count(),
  ]);
  res.json({ jobs, testimonials, clients, gallery, metrics });
});

// --- Site settings (singleton) ---
contentAdminRouter.get("/settings", async (_req, res) => {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  res.json(settings);
});

contentAdminRouter.put("/settings", async (req, res) => {
  const phone = String(req.body?.phone ?? "").trim();
  const phoneHref = String(req.body?.phoneHref ?? "").trim();
  const email = String(req.body?.email ?? "").trim();
  const addressLine1 = String(req.body?.addressLine1 ?? "").trim();
  const city = String(req.body?.city ?? "").trim();
  const postalCode = String(req.body?.postalCode ?? "").trim();
  const country = String(req.body?.country ?? "").trim();

  if (!phone || !phoneHref || !email || !addressLine1 || !city || !postalCode || !country) {
    res.status(400).json({ error: "Required contact fields are missing." });
    return;
  }

  const data = {
    phone,
    phoneHref,
    email,
    addressLine1,
    addressLine2: String(req.body?.addressLine2 ?? "").trim() || null,
    city,
    postalCode,
    country,
    hours: parseJsonField(req.body?.hours, []),
    social: parseJsonField(req.body?.social, {}),
    sectorsServed: parseJsonField(req.body?.sectorsServed, []),
  };

  const settings = await prisma.siteSettings.upsert({
    where: { id: "default" },
    create: { id: "default", ...data },
    update: data,
  });
  res.json(settings);
});

// --- Homepage content (singleton) ---
contentAdminRouter.get("/homepage", async (_req, res) => {
  const homepage = await prisma.homepageContent.findUnique({ where: { id: "default" } });
  res.json(homepage);
});

contentAdminRouter.put("/homepage", async (req, res) => {
  const heroTagline = String(req.body?.heroTagline ?? "").trim();
  const heroSubheading = String(req.body?.heroSubheading ?? "").trim();
  const heroPrimaryCtaLabel = String(req.body?.heroPrimaryCtaLabel ?? "").trim();
  const heroPrimaryCtaHref = String(req.body?.heroPrimaryCtaHref ?? "").trim();
  const heroSecondaryCtaLabel = String(req.body?.heroSecondaryCtaLabel ?? "").trim();
  const heroSecondaryCtaHref = String(req.body?.heroSecondaryCtaHref ?? "").trim();

  if (
    !heroTagline ||
    !heroSubheading ||
    !heroPrimaryCtaLabel ||
    !heroPrimaryCtaHref ||
    !heroSecondaryCtaLabel ||
    !heroSecondaryCtaHref
  ) {
    res.status(400).json({ error: "All homepage hero fields are required." });
    return;
  }

  const data = {
    heroTagline,
    heroSubheading,
    heroPrimaryCtaLabel,
    heroPrimaryCtaHref,
    heroSecondaryCtaLabel,
    heroSecondaryCtaHref,
    differentiators: parseJsonField(req.body?.differentiators, []),
  };

  const homepage = await prisma.homepageContent.upsert({
    where: { id: "default" },
    create: { id: "default", ...data },
    update: data,
  });
  res.json(homepage);
});

// --- Metrics ---
contentAdminRouter.get("/metrics", async (_req, res) => {
  res.json(await prisma.siteMetric.findMany({ orderBy: { displayOrder: "asc" } }));
});

contentAdminRouter.get("/metrics/:id", async (req, res) => {
  const metric = await prisma.siteMetric.findUnique({ where: { id: param(req.params.id) } });
  if (!metric) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(metric);
});

contentAdminRouter.post("/metrics", async (req, res) => {
  const key = String(req.body?.key ?? "").trim();
  const label = String(req.body?.label ?? "").trim();
  const value = String(req.body?.value ?? "").trim();
  if (!key || !label || !value) {
    res.status(400).json({ error: "Key, label, and value are required." });
    return;
  }
  try {
    const metric = await prisma.siteMetric.create({
      data: {
        key,
        label,
        value,
        displayOrder: Number(req.body?.displayOrder ?? 0),
      },
    });
    res.status(201).json(metric);
  } catch {
    res.status(400).json({ error: "Could not save — is the key already in use?" });
  }
});

contentAdminRouter.put("/metrics/:id", async (req, res) => {
  const key = String(req.body?.key ?? "").trim();
  const label = String(req.body?.label ?? "").trim();
  const value = String(req.body?.value ?? "").trim();
  if (!key || !label || !value) {
    res.status(400).json({ error: "Key, label, and value are required." });
    return;
  }
  try {
    const metric = await prisma.siteMetric.update({
      where: { id: param(req.params.id) },
      data: {
        key,
        label,
        value,
        displayOrder: Number(req.body?.displayOrder ?? 0),
      },
    });
    res.json(metric);
  } catch {
    res.status(400).json({ error: "Could not save metric." });
  }
});

contentAdminRouter.delete("/metrics/:id", async (req, res) => {
  await prisma.siteMetric.delete({ where: { id: param(req.params.id) } }).catch(() => null);
  res.status(204).send();
});

// --- Careers / jobs ---
contentAdminRouter.get("/jobs", async (_req, res) => {
  res.json(await prisma.jobOpening.findMany({ orderBy: { createdAt: "desc" } }));
});

contentAdminRouter.get("/jobs/:id", async (req, res) => {
  const job = await prisma.jobOpening.findUnique({ where: { id: param(req.params.id) } });
  if (!job) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(job);
});

contentAdminRouter.post("/jobs", async (req, res) => {
  const slug = String(req.body?.slug ?? "").trim();
  const title = String(req.body?.title ?? "").trim();
  const type = String(req.body?.type ?? "").trim();
  const location = String(req.body?.location ?? "").trim();
  const summary = String(req.body?.summary ?? "").trim();
  if (!slug || !title || !type || !location || !summary) {
    res.status(400).json({ error: "Slug, title, type, location, and summary are required." });
    return;
  }
  try {
    const job = await prisma.jobOpening.create({
      data: {
        slug,
        title,
        type,
        location,
        summary,
        description: String(req.body?.description ?? "").trim() || null,
        active: asBool(req.body?.active ?? true),
      },
    });
    res.status(201).json(job);
  } catch {
    res.status(400).json({ error: "Could not save — is the slug already in use?" });
  }
});

contentAdminRouter.put("/jobs/:id", async (req, res) => {
  const slug = String(req.body?.slug ?? "").trim();
  const title = String(req.body?.title ?? "").trim();
  const type = String(req.body?.type ?? "").trim();
  const location = String(req.body?.location ?? "").trim();
  const summary = String(req.body?.summary ?? "").trim();
  if (!slug || !title || !type || !location || !summary) {
    res.status(400).json({ error: "Slug, title, type, location, and summary are required." });
    return;
  }
  try {
    const job = await prisma.jobOpening.update({
      where: { id: param(req.params.id) },
      data: {
        slug,
        title,
        type,
        location,
        summary,
        description: String(req.body?.description ?? "").trim() || null,
        active: asBool(req.body?.active ?? true),
      },
    });
    res.json(job);
  } catch {
    res.status(400).json({ error: "Could not save job." });
  }
});

contentAdminRouter.delete("/jobs/:id", async (req, res) => {
  await prisma.jobOpening.delete({ where: { id: param(req.params.id) } }).catch(() => null);
  res.status(204).send();
});

// --- Testimonials ---
contentAdminRouter.get("/testimonials", async (_req, res) => {
  res.json(await prisma.testimonial.findMany({ orderBy: { displayOrder: "asc" } }));
});

contentAdminRouter.get("/testimonials/:id", async (req, res) => {
  const row = await prisma.testimonial.findUnique({ where: { id: param(req.params.id) } });
  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(row);
});

contentAdminRouter.post("/testimonials", upload.single("photo"), async (req, res) => {
  const authorName = String(req.body?.authorName ?? "").trim();
  const quote = String(req.body?.quote ?? "").trim();
  if (!authorName || !quote) {
    res.status(400).json({ error: "Author name and quote are required." });
    return;
  }
  const photoUrl = req.file ? await saveUpload(req.file) : undefined;
  const ratingRaw = req.body?.rating;
  const rating =
    ratingRaw === "" || ratingRaw == null ? null : Number(ratingRaw);

  const row = await prisma.testimonial.create({
    data: {
      authorName,
      authorTitle: String(req.body?.authorTitle ?? "").trim() || null,
      quote,
      photoUrl,
      rating: Number.isFinite(rating) ? rating : null,
      displayOrder: Number(req.body?.displayOrder ?? 0),
    },
  });
  res.status(201).json(row);
});

contentAdminRouter.put("/testimonials/:id", upload.single("photo"), async (req, res) => {
  const existing = await prisma.testimonial.findUnique({
    where: { id: param(req.params.id) },
  });
  if (!existing) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  const authorName = String(req.body?.authorName ?? "").trim();
  const quote = String(req.body?.quote ?? "").trim();
  if (!authorName || !quote) {
    res.status(400).json({ error: "Author name and quote are required." });
    return;
  }
  // Empty input keeps the stored photo; `removePhoto` is the explicit "no photo".
  let photoUrl = existing.photoUrl;
  if (req.file) {
    await deleteStoredUrl(existing.photoUrl);
    photoUrl = await saveUpload(req.file);
  } else if (asBool(req.body?.removePhoto)) {
    await deleteStoredUrl(existing.photoUrl);
    photoUrl = null;
  }
  const ratingRaw = req.body?.rating;
  const rating =
    ratingRaw === "" || ratingRaw == null ? null : Number(ratingRaw);

  const row = await prisma.testimonial.update({
    where: { id: existing.id },
    data: {
      authorName,
      authorTitle: String(req.body?.authorTitle ?? "").trim() || null,
      quote,
      photoUrl,
      rating: Number.isFinite(rating) ? rating : null,
      displayOrder: Number(req.body?.displayOrder ?? 0),
    },
  });
  res.json(row);
});

contentAdminRouter.delete("/testimonials/:id", async (req, res) => {
  const existing = await prisma.testimonial.findUnique({
    where: { id: param(req.params.id) },
  });
  await deleteStoredUrl(existing?.photoUrl);
  await prisma.testimonial.delete({ where: { id: param(req.params.id) } }).catch(() => null);
  res.status(204).send();
});

// --- Clients ---
contentAdminRouter.get("/clients", async (_req, res) => {
  res.json(await prisma.client.findMany({ orderBy: { displayOrder: "asc" } }));
});

contentAdminRouter.get("/clients/:id", async (req, res) => {
  const row = await prisma.client.findUnique({ where: { id: param(req.params.id) } });
  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(row);
});

contentAdminRouter.post("/clients", upload.single("logo"), async (req, res) => {
  const name = String(req.body?.name ?? "").trim();
  if (!name) {
    res.status(400).json({ error: "Name is required." });
    return;
  }
  // Optional: the public logo wall falls back to the client's name as a wordmark,
  // and the form has never marked the file input required.
  const logoUrl = req.file ? await saveUpload(req.file) : null;
  const row = await prisma.client.create({
    data: {
      name,
      logoUrl,
      websiteUrl: String(req.body?.websiteUrl ?? "").trim() || null,
      sector: String(req.body?.sector ?? "").trim() || null,
      description: String(req.body?.description ?? "").trim() || null,
      displayOrder: Number(req.body?.displayOrder ?? 0),
    },
  });
  res.status(201).json(row);
});

contentAdminRouter.put("/clients/:id", upload.single("logo"), async (req, res) => {
  const existing = await prisma.client.findUnique({ where: { id: param(req.params.id) } });
  if (!existing) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  const name = String(req.body?.name ?? "").trim();
  if (!name) {
    res.status(400).json({ error: "Name is required." });
    return;
  }
  let logoUrl = existing.logoUrl;
  if (req.file) {
    await deleteStoredUrl(existing.logoUrl);
    logoUrl = await saveUpload(req.file);
  } else if (asBool(req.body?.removeLogo)) {
    await deleteStoredUrl(existing.logoUrl);
    logoUrl = null;
  }
  const row = await prisma.client.update({
    where: { id: existing.id },
    data: {
      name,
      logoUrl,
      websiteUrl: String(req.body?.websiteUrl ?? "").trim() || null,
      sector: String(req.body?.sector ?? "").trim() || null,
      description: String(req.body?.description ?? "").trim() || null,
      displayOrder: Number(req.body?.displayOrder ?? 0),
    },
  });
  res.json(row);
});

contentAdminRouter.delete("/clients/:id", async (req, res) => {
  const existing = await prisma.client.findUnique({ where: { id: param(req.params.id) } });
  await deleteStoredUrl(existing?.logoUrl);
  await prisma.client.delete({ where: { id: param(req.params.id) } }).catch(() => null);
  res.status(204).send();
});

// --- Gallery ---
contentAdminRouter.get("/gallery", async (_req, res) => {
  res.json(await prisma.galleryImage.findMany({ orderBy: { displayOrder: "asc" } }));
});

contentAdminRouter.get("/gallery/:id", async (req, res) => {
  const row = await prisma.galleryImage.findUnique({ where: { id: param(req.params.id) } });
  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(row);
});

contentAdminRouter.post("/gallery", upload.single("image"), async (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: "Image file is required." });
    return;
  }
  const imageUrl = await saveUpload(req.file);
  const row = await prisma.galleryImage.create({
    data: {
      imageUrl,
      caption: String(req.body?.caption ?? "").trim() || null,
      category: String(req.body?.category ?? "").trim() || null,
      displayOrder: Number(req.body?.displayOrder ?? 0),
    },
  });
  res.status(201).json(row);
});

contentAdminRouter.put("/gallery/:id", upload.single("image"), async (req, res) => {
  const existing = await prisma.galleryImage.findUnique({
    where: { id: param(req.params.id) },
  });
  if (!existing) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  let imageUrl = existing.imageUrl;
  if (req.file) {
    await deleteStoredUrl(existing.imageUrl);
    imageUrl = await saveUpload(req.file);
  }
  const row = await prisma.galleryImage.update({
    where: { id: existing.id },
    data: {
      imageUrl,
      caption: String(req.body?.caption ?? "").trim() || null,
      category: String(req.body?.category ?? "").trim() || null,
      displayOrder: Number(req.body?.displayOrder ?? 0),
    },
  });
  res.json(row);
});

contentAdminRouter.delete("/gallery/:id", async (req, res) => {
  const existing = await prisma.galleryImage.findUnique({
    where: { id: param(req.params.id) },
  });
  await deleteStoredUrl(existing?.imageUrl);
  await prisma.galleryImage.delete({ where: { id: param(req.params.id) } }).catch(() => null);
  res.status(204).send();
});
