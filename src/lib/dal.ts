import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { readSessionCookie, type SessionPayload } from "@/lib/session";
import { AdminRole } from "@/generated/prisma/enums";

// Centralizes the "is this request from a logged-in admin" check.
// Cached per-request so multiple calls during one render don't re-verify.
export const verifySession = cache(async (): Promise<SessionPayload> => {
  const session = await readSessionCookie();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
});

// Use inside Server Actions / Route Handlers where you want to check but
// not redirect (e.g. to return a form error instead).
export const getSession = cache(async (): Promise<SessionPayload | null> => {
  return readSessionCookie();
});

export async function requireRole(...allowed: AdminRole[]) {
  const session = await verifySession();
  if (!allowed.includes(session.role)) {
    redirect("/admin");
  }
  return session;
}

export function isSuperAdmin(session: SessionPayload) {
  return session.role === AdminRole.SUPER_ADMIN;
}
