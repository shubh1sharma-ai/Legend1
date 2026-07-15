"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/dal";
import { storage } from "@/lib/storage";
import { AdminRole } from "@/generated/prisma/enums";

async function uploadCoverIfProvided(formData: FormData) {
  const file = formData.get("cover");
  if (!(file instanceof File) || file.size === 0) return undefined;
  const buffer = Buffer.from(await file.arrayBuffer());
  const { url } = await storage.save({
    buffer,
    filename: file.name,
    contentType: file.type,
  });
  return url;
}

export type InsightFormState = { error: string } | undefined;

export async function createInsight(
  _prevState: InsightFormState,
  formData: FormData
): Promise<InsightFormState> {
  await requireRole(AdminRole.SUPER_ADMIN, AdminRole.EDITOR);

  const slug = String(formData.get("slug") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const published = formData.get("published") === "on";

  if (!slug || !title || !category || !summary || !body) {
    return { error: "All fields except the cover image are required." };
  }

  const coverImageUrl = await uploadCoverIfProvided(formData);

  try {
    await prisma.insight.create({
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
  } catch {
    return { error: "Could not save — is the slug already in use?" };
  }

  revalidatePath("/insights");
  revalidatePath("/admin/insights");
  redirect("/admin/insights");
}

export async function updateInsight(
  id: string,
  _prevState: InsightFormState,
  formData: FormData
): Promise<InsightFormState> {
  await requireRole(AdminRole.SUPER_ADMIN, AdminRole.EDITOR);

  const slug = String(formData.get("slug") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const published = formData.get("published") === "on";

  if (!slug || !title || !category || !summary || !body) {
    return { error: "All fields except the cover image are required." };
  }

  const existing = await prisma.insight.findUnique({ where: { id } });
  if (!existing) {
    return { error: "This article no longer exists." };
  }

  const newCoverUrl = await uploadCoverIfProvided(formData);
  if (newCoverUrl && existing.coverImageUrl) {
    const oldKey = existing.coverImageUrl.split("/").pop();
    if (oldKey) await storage.delete(oldKey);
  }

  try {
    await prisma.insight.update({
      where: { id },
      data: {
        slug,
        title,
        category,
        summary,
        body,
        coverImageUrl: newCoverUrl ?? existing.coverImageUrl,
        published,
        publishedAt: published ? existing.publishedAt ?? new Date() : null,
      },
    });
  } catch {
    return { error: "Could not save — is the slug already in use?" };
  }

  revalidatePath("/insights");
  revalidatePath(`/insights/${slug}`);
  revalidatePath("/admin/insights");
  redirect("/admin/insights");
}

export async function deleteInsight(id: string) {
  await requireRole(AdminRole.SUPER_ADMIN, AdminRole.EDITOR);

  const existing = await prisma.insight.findUnique({ where: { id } });
  if (existing?.coverImageUrl) {
    const key = existing.coverImageUrl.split("/").pop();
    if (key) await storage.delete(key);
  }

  await prisma.insight.delete({ where: { id } });

  revalidatePath("/insights");
  revalidatePath("/admin/insights");
  redirect("/admin/insights");
}

export async function togglePublish(id: string, publish: boolean) {
  await requireRole(AdminRole.SUPER_ADMIN, AdminRole.EDITOR);

  await prisma.insight.update({
    where: { id },
    data: {
      published: publish,
      publishedAt: publish ? new Date() : null,
    },
  });

  revalidatePath("/insights");
  revalidatePath("/admin/insights");
}
