"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/dal";
import { storage } from "@/lib/storage";
import { AdminRole, PersonGroup } from "@/generated/prisma/enums";

function parseLines(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseCsv(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

async function uploadPhotoIfProvided(formData: FormData) {
  const file = formData.get("photo");
  if (!(file instanceof File) || file.size === 0) return undefined;
  const buffer = Buffer.from(await file.arrayBuffer());
  const { url } = await storage.save({
    buffer,
    filename: file.name,
    contentType: file.type,
  });
  return url;
}

export type PersonFormState = { error: string } | undefined;

export async function createPerson(
  _prevState: PersonFormState,
  formData: FormData
): Promise<PersonFormState> {
  await requireRole(AdminRole.SUPER_ADMIN, AdminRole.EDITOR);

  const slug = String(formData.get("slug") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const group = String(formData.get("group") ?? "") as PersonGroup;

  if (!slug || !name || !title) {
    return { error: "Name, slug, and title are required." };
  }

  const photoUrl = await uploadPhotoIfProvided(formData);

  try {
    await prisma.person.create({
      data: {
        slug,
        name,
        title,
        group,
        bio: parseLines(formData.get("bio")),
        credentials: parseCsv(formData.get("credentials")),
        photoUrl,
        displayOrder: Number(formData.get("displayOrder") ?? 0),
      },
    });
  } catch {
    return { error: "Could not save — is the slug already in use?" };
  }

  revalidatePath("/people");
  revalidatePath("/admin/people");
  redirect("/admin/people");
}

export async function updatePerson(
  id: string,
  _prevState: PersonFormState,
  formData: FormData
): Promise<PersonFormState> {
  await requireRole(AdminRole.SUPER_ADMIN, AdminRole.EDITOR);

  const slug = String(formData.get("slug") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const group = String(formData.get("group") ?? "") as PersonGroup;

  if (!slug || !name || !title) {
    return { error: "Name, slug, and title are required." };
  }

  const existing = await prisma.person.findUnique({ where: { id } });
  if (!existing) {
    return { error: "This profile no longer exists." };
  }

  const newPhotoUrl = await uploadPhotoIfProvided(formData);
  if (newPhotoUrl && existing.photoUrl) {
    const oldKey = existing.photoUrl.split("/").pop();
    if (oldKey) await storage.delete(oldKey);
  }

  try {
    await prisma.person.update({
      where: { id },
      data: {
        slug,
        name,
        title,
        group,
        bio: parseLines(formData.get("bio")),
        credentials: parseCsv(formData.get("credentials")),
        photoUrl: newPhotoUrl ?? existing.photoUrl,
        displayOrder: Number(formData.get("displayOrder") ?? 0),
      },
    });
  } catch {
    return { error: "Could not save — is the slug already in use?" };
  }

  revalidatePath("/people");
  revalidatePath(`/people/${slug}`);
  revalidatePath("/admin/people");
  redirect("/admin/people");
}

export async function deletePerson(id: string) {
  await requireRole(AdminRole.SUPER_ADMIN, AdminRole.EDITOR);

  const existing = await prisma.person.findUnique({ where: { id } });
  if (existing?.photoUrl) {
    const key = existing.photoUrl.split("/").pop();
    if (key) await storage.delete(key);
  }

  await prisma.person.delete({ where: { id } });

  revalidatePath("/people");
  revalidatePath("/admin/people");
  redirect("/admin/people");
}
