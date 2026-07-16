"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { apiFetch } from "@/lib/api";

type Row = { id: string; authorName: string; authorTitle: string | null };

export default function TestimonialsAdminPage() {
  const [rows, setRows] = useState<Row[]>([]);

  async function load() {
    setRows(await apiFetch<Row[]>("/api/admin/testimonials"));
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function onDelete(id: string) {
    await apiFetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-navy-950">Testimonials</h1>
        <Link
          href="/testimonials/new"
          className="rounded-sm bg-brass-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brass-400"
        >
          Add testimonial
        </Link>
      </div>
      <div className="mt-8 overflow-hidden rounded-sm border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy-950/5 text-xs uppercase tracking-wide text-ink/60">
            <tr>
              <th className="px-4 py-3">Author</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 font-medium text-navy-950">{row.authorName}</td>
                <td className="px-4 py-3 text-ink/70">{row.authorTitle ?? "—"}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-3">
                    <Link
                      href={`/testimonials/${row.id}/edit`}
                      className="font-semibold text-navy-950 hover:text-brass-500"
                    >
                      Edit
                    </Link>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        onDelete(row.id);
                      }}
                    >
                      <DeleteButton confirmText={`Delete testimonial by ${row.authorName}?`} />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-ink/50">
                  No testimonials yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
