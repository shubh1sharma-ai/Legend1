"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/dal";
import { hashPassword } from "@/lib/password";
import { AdminRole } from "@/generated/prisma/enums";

export type UserFormState = { error: string } | undefined;

export async function createAdminUser(
  _prevState: UserFormState,
  formData: FormData
): Promise<UserFormState> {
  await requireRole(AdminRole.SUPER_ADMIN);

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");
  const role = String(formData.get("role") ?? "EDITOR") as AdminRole;

  if (!name || !email || password.length < 8) {
    return {
      error: "Name and email are required; password must be at least 8 characters.",
    };
  }

  try {
    await prisma.adminUser.create({
      data: { name, email, role, passwordHash: await hashPassword(password) },
    });
  } catch {
    return { error: "Could not create user — is that email already in use?" };
  }

  revalidatePath("/admin/users");
  redirect("/admin/users");
}

export async function deleteAdminUser(id: string) {
  const session = await requireRole(AdminRole.SUPER_ADMIN);

  if (session.userId === id) {
    // Refuse silently rather than letting a super admin lock themselves out.
    redirect("/admin/users");
  }

  await prisma.adminUser.delete({ where: { id } });
  revalidatePath("/admin/users");
  redirect("/admin/users");
}
