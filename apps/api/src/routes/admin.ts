import { Router } from "express";
import multer from "multer";
import { prisma } from "../db.js";
import { storage } from "../storage.js";
import { hashPassword } from "../password.js";
import {
  requireAuth,
  requireRole,
  type AuthedRequest,
} from "../auth.js";
import type { PersonGroup, AdminRole } from "../generated/prisma/enums.js";
import { contentAdminRouter } from "./admin-content.js";

export const adminRouter = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 8 * 1024 * 1024 } });

function param(value: string | string[]): string {
  return Array.isArray(value) ? value[0] : value;
}

adminRouter.use(requireAuth);
adminRouter.use(contentAdminRouter);

function parseLines(value: unknown): string[] {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseCsv(value: unknown): string[] {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter((item) => Boolean(item) && item !== "()" && !/^\(\s*\)$/.test(item));
}

function optionalString(value: unknown): string | null {
  const trimmed = String(value ?? "").trim();
  return trimmed || null;
}

function richTextHasContent(value: unknown): boolean {
  const raw = String(value ?? "");
  return raw.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().length > 0;
}

function asBool(value: unknown) {
  return value === "on" || value === "true" || value === true;
}

async function deleteStoredUrl(url: string | null | undefined) {
  if (!url) return;
  await storage.delete(url);
}

// --- Dashboard ---
adminRouter.get("/dashboard", async (_req, res) => {
  const [
    peopleCount,
    insightsCount,
    publishedCount,
    jobsCount,
    testimonialsCount,
    clientsCount,
    galleryCount,
  ] = await Promise.all([
    prisma.person.count(),
    prisma.insight.count(),
    prisma.insight.count({ where: { published: true } }),
    prisma.jobOpening.count({ where: { active: true } }),
    prisma.testimonial.count(),
    prisma.client.count(),
    prisma.galleryImage.count(),
  ]);
  res.json({
    peopleCount,
    insightsCount,
    publishedCount,
    jobsCount,
    testimonialsCount,
    clientsCount,
    galleryCount,
  });
});

// --- People ---
adminRouter.get("/people", async (_req, res) => {
  const people = await prisma.person.findMany({
    orderBy: [{ group: "asc" }, { displayOrder: "asc" }],
  });
  res.json(people);
});

adminRouter.get("/people/:id", async (req, res) => {
  const person = await prisma.person.findUnique({ where: { id: param(req.params.id) } });
  if (!person) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(person);
});

adminRouter.post("/people", upload.single("photo"), async (req, res) => {
  const slug = String(req.body.slug ?? "").trim();
  const name = String(req.body.name ?? "").trim();
  const title = String(req.body.title ?? "").trim();
  const group = String(req.body.group ?? "") as PersonGroup;

  if (!slug || !name || !title) {
    res.status(400).json({ error: "Name, slug, and title are required." });
    return;
  }

  let photoUrl: string | undefined;
  if (req.file) {
    const saved = await storage.save({
      buffer: req.file.buffer,
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });
    photoUrl = saved.url;
  }

  try {
    const person = await prisma.person.create({
      data: {
        slug,
        name,
        title,
        group,
        bio: parseLines(req.body.bio),
        credentials: parseCsv(req.body.credentials),
        email: optionalString(req.body.email),
        phone: optionalString(req.body.phone),
        phoneHref: optionalString(req.body.phoneHref),
        photoUrl,
        displayOrder: Number(req.body.displayOrder ?? 0),
      },
    });
    res.status(201).json(person);
  } catch {
    res.status(400).json({ error: "Could not save — is the slug already in use?" });
  }
});

adminRouter.put("/people/:id", upload.single("photo"), async (req, res) => {
  const existing = await prisma.person.findUnique({ where: { id: param(req.params.id) } });
  if (!existing) {
    res.status(404).json({ error: "Not found" });
    return;
  }

  const slug = String(req.body.slug ?? "").trim();
  const name = String(req.body.name ?? "").trim();
  const title = String(req.body.title ?? "").trim();
  const group = String(req.body.group ?? "") as PersonGroup;

  if (!slug || !name || !title) {
    res.status(400).json({ error: "Name, slug, and title are required." });
    return;
  }

  // An empty file input means "keep the current photo"; `removePhoto` is how the
  // panel asks for no photo at all, which is otherwise unreachable once one is set.
  let photoUrl = existing.photoUrl;
  if (req.file) {
    await deleteStoredUrl(existing.photoUrl);
    const saved = await storage.save({
      buffer: req.file.buffer,
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });
    photoUrl = saved.url;
  } else if (asBool(req.body.removePhoto)) {
    await deleteStoredUrl(existing.photoUrl);
    photoUrl = null;
  }

  try {
    const person = await prisma.person.update({
      where: { id: existing.id },
      data: {
        slug,
        name,
        title,
        group,
        bio: parseLines(req.body.bio),
        credentials: parseCsv(req.body.credentials),
        email: optionalString(req.body.email),
        phone: optionalString(req.body.phone),
        phoneHref: optionalString(req.body.phoneHref),
        photoUrl,
        displayOrder: Number(req.body.displayOrder ?? 0),
      },
    });
    res.json(person);
  } catch {
    res.status(400).json({ error: "Could not save — is the slug already in use?" });
  }
});

adminRouter.delete("/people/:id", async (req, res) => {
  const existing = await prisma.person.findUnique({ where: { id: param(req.params.id) } });
  await deleteStoredUrl(existing?.photoUrl);
  await prisma.person.delete({ where: { id: param(req.params.id) } }).catch(() => null);
  res.status(204).send();
});

// --- Insights ---
adminRouter.get("/insights", async (_req, res) => {
  const insights = await prisma.insight.findMany({ orderBy: { createdAt: "desc" } });
  res.json(insights);
});

adminRouter.get("/insights/:id", async (req, res) => {
  const insight = await prisma.insight.findUnique({ where: { id: param(req.params.id) } });
  if (!insight) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(insight);
});

adminRouter.post("/insights", upload.single("cover"), async (req, res) => {
  const slug = String(req.body.slug ?? "").trim();
  const title = String(req.body.title ?? "").trim();
  const category = String(req.body.category ?? "").trim();
  const summary = String(req.body.summary ?? "").trim();
  const body = String(req.body.body ?? "").trim();
  const published =
    req.body.published === "on" ||
    req.body.published === "true" ||
    req.body.published === true;

  if (!slug || !title || !category || !summary || !richTextHasContent(body)) {
    res.status(400).json({ error: "All fields except the cover image are required." });
    return;
  }

  let coverImageUrl: string | undefined;
  if (req.file) {
    const saved = await storage.save({
      buffer: req.file.buffer,
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });
    coverImageUrl = saved.url;
  }

  try {
    const insight = await prisma.insight.create({
      data: {
        slug,
        title,
        category,
        summary,
        body,
        coverImageUrl,
        published,
        publishedAt: published ? new Date() : null,
      },
    });
    res.status(201).json(insight);
  } catch {
    res.status(400).json({ error: "Could not save — is the slug already in use?" });
  }
});

adminRouter.put("/insights/:id", upload.single("cover"), async (req, res) => {
  const existing = await prisma.insight.findUnique({ where: { id: param(req.params.id) } });
  if (!existing) {
    res.status(404).json({ error: "Not found" });
    return;
  }

  const slug = String(req.body.slug ?? "").trim();
  const title = String(req.body.title ?? "").trim();
  const category = String(req.body.category ?? "").trim();
  const summary = String(req.body.summary ?? "").trim();
  const body = String(req.body.body ?? "").trim();
  const published =
    req.body.published === "on" ||
    req.body.published === "true" ||
    req.body.published === true;

  if (!slug || !title || !category || !summary || !richTextHasContent(body)) {
    res.status(400).json({ error: "All fields except the cover image are required." });
    return;
  }

  let coverImageUrl = existing.coverImageUrl;
  if (req.file) {
    await deleteStoredUrl(existing.coverImageUrl);
    const saved = await storage.save({
      buffer: req.file.buffer,
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });
    coverImageUrl = saved.url;
  } else if (asBool(req.body.removeCover)) {
    await deleteStoredUrl(existing.coverImageUrl);
    coverImageUrl = null;
  }

  try {
    const insight = await prisma.insight.update({
      where: { id: existing.id },
      data: {
        slug,
        title,
        category,
        summary,
        body,
        coverImageUrl,
        published,
        publishedAt: published ? existing.publishedAt ?? new Date() : null,
      },
    });
    res.json(insight);
  } catch {
    res.status(400).json({ error: "Could not save — is the slug already in use?" });
  }
});

adminRouter.patch("/insights/:id/publish", async (req, res) => {
  const publish = Boolean(req.body?.published);
  const insight = await prisma.insight.update({
    where: { id: param(req.params.id) },
    data: {
      published: publish,
      publishedAt: publish ? new Date() : null,
    },
  });
  res.json(insight);
});

adminRouter.delete("/insights/:id", async (req, res) => {
  const existing = await prisma.insight.findUnique({ where: { id: param(req.params.id) } });
  await deleteStoredUrl(existing?.coverImageUrl);
  await prisma.insight.delete({ where: { id: param(req.params.id) } }).catch(() => null);
  res.status(204).send();
});

// --- Admin users (SUPER_ADMIN only) ---
adminRouter.get(
  "/users",
  requireRole("SUPER_ADMIN"),
  async (_req, res) => {
    const users = await prisma.adminUser.findMany({
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
    res.json(users);
  }
);

adminRouter.post(
  "/users",
  requireRole("SUPER_ADMIN"),
  async (req, res) => {
    const name = String(req.body?.name ?? "").trim();
    const email = String(req.body?.email ?? "")
      .trim()
      .toLowerCase();
    const password = String(req.body?.password ?? "");
    const role = String(req.body?.role ?? "EDITOR") as AdminRole;

    if (!name || !email || password.length < 8) {
      res.status(400).json({
        error:
          "Name and email are required; password must be at least 8 characters.",
      });
      return;
    }

    try {
      const user = await prisma.adminUser.create({
        data: {
          name,
          email,
          role,
          passwordHash: await hashPassword(password),
        },
        select: { id: true, name: true, email: true, role: true },
      });
      res.status(201).json(user);
    } catch {
      res.status(400).json({ error: "Could not create user — email already in use?" });
    }
  }
);

adminRouter.delete(
  "/users/:id",
  requireRole("SUPER_ADMIN"),
  async (req: AuthedRequest, res) => {
    if (req.user?.userId === param(req.params.id)) {
      res.status(400).json({ error: "You cannot delete your own account." });
      return;
    }
    await prisma.adminUser.delete({ where: { id: param(req.params.id) } }).catch(() => null);
    res.status(204).send();
  }
);
