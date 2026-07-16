"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { apiFetch, clearToken, getToken } from "@/lib/api";

type User = { id: string; name: string; email: string; role: string };

export function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    apiFetch<{ user: User }>("/api/auth/me")
      .then((data) => {
        setUser(data.user);
        setReady(true);
      })
      .catch(() => {
        clearToken();
        router.replace("/login");
      });
  }, [router]);

  if (!ready || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-ink/60">
        Loading…
      </div>
    );
  }

  return (
    <AdminShell
      session={{ name: user.name, role: user.role }}
      onLogout={() => {
        clearToken();
        router.replace("/login");
      }}
    >
      {children}
    </AdminShell>
  );
}
