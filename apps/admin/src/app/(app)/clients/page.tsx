"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { apiFetch } from "@/lib/api";

type Row = { id: string; name: string; sector: string | null };

export default function ClientsAdminPage() {
  const [rows, setRows] = useState<Row[]>([]);

  async function load() {
    setRows(await apiFetch<Row[]>("/api/admin/clients"));
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function onDelete(id: string) {
    await apiFetch(`/api/admin/clients/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-navy-950">Clients</h1>
        <Link
          href="/clients/new"
          className="rounded-sm bg-brass-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brass-400"
        >
          Add client
        </Link>
      </div>
      <div className="mt-8 overflow-hidden rounded-sm border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy-950/5 text-xs uppercase tracking-wide text-ink/60">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Sector</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 font-medium text-navy-950">{row.name}</td>
                <td className="px-4 py-3 text-ink/70">{row.sector ?? "—"}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-3">
                    <Link href={`/clients/${row.id}/edit`} className="font-semibold text-navy-950 hover:text-brass-500">
                      Edit
                    </Link>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        onDelete(row.id);
                      }}
                    >
                      <DeleteButton confirmText={`Delete ${row.name}?`} />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-ink/50">
                  No clients yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
