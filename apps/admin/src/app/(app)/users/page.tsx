"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { apiFetch } from "@/lib/api";

type User = { id: string; name: string; email: string; role: string };

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [meId, setMeId] = useState<string | null>(null);

  async function load() {
    const [list, me] = await Promise.all([
      apiFetch<User[]>("/api/admin/users"),
      apiFetch<{ user: User }>("/api/auth/me"),
    ]);
    setUsers(list);
    setMeId(me.user.id);
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function onDelete(id: string) {
    await apiFetch(`/api/admin/users/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-navy-950">Admin users</h1>
        <Link
          href="/users/new"
          className="rounded-sm bg-brass-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brass-400"
        >
          Add user
        </Link>
      </div>
      <p className="mt-2 text-sm text-ink/60">
        SUPER_ADMIN accounts can manage other admin users. EDITOR accounts can manage people and insights only.
      </p>
      <div className="mt-8 overflow-hidden rounded-sm border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy-950/5 text-xs uppercase tracking-wide text-ink/60">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-4 py-3 font-medium text-navy-950">
                  {user.name}
                  {user.id === meId ? (
                    <span className="ml-2 text-xs text-ink/40">(you)</span>
                  ) : null}
                </td>
                <td className="px-4 py-3 text-ink/70">{user.email}</td>
                <td className="px-4 py-3 text-ink/70">{user.role.replace("_", " ")}</td>
                <td className="px-4 py-3 text-right">
                  {user.id !== meId ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        onDelete(user.id);
                      }}
                    >
                      <DeleteButton confirmText={`Remove ${user.name}'s access?`} />
                    </form>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
