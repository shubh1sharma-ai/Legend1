"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { apiFetch } from "@/lib/api";

type Insight = {
  id: string;
  title: string;
  category: string;
  published: boolean;
};

export default function AdminInsightsPage() {
  const [insights, setInsights] = useState<Insight[]>([]);

  async function load() {
    setInsights(await apiFetch<Insight[]>("/api/admin/insights"));
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function togglePublish(id: string, published: boolean) {
    await apiFetch(`/api/admin/insights/${id}/publish`, {
      method: "PATCH",
      body: JSON.stringify({ published }),
    });
    await load();
  }

  async function onDelete(id: string) {
    await apiFetch(`/api/admin/insights/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-navy-950">Insights</h1>
        <Link
          href="/insights/new"
          className="rounded-sm bg-brass-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brass-400"
        >
          New article
        </Link>
      </div>
      <div className="mt-8 overflow-hidden rounded-sm border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy-950/5 text-xs uppercase tracking-wide text-ink/60">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {insights.map((insight) => (
              <tr key={insight.id}>
                <td className="px-4 py-3 font-medium text-navy-950">{insight.title}</td>
                <td className="px-4 py-3 text-ink/70">{insight.category}</td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => togglePublish(insight.id, !insight.published)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      insight.published
                        ? "bg-brass-500/10 text-brass-500"
                        : "bg-ink/10 text-ink/60"
                    }`}
                  >
                    {insight.published ? "Published" : "Draft"}
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-3">
                    <Link
                      href={`/insights/${insight.id}/edit`}
                      className="font-semibold text-navy-950 hover:text-brass-500"
                    >
                      Edit
                    </Link>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        onDelete(insight.id);
                      }}
                    >
                      <DeleteButton confirmText={`Delete "${insight.title}"?`} />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {insights.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-ink/50">
                  No articles yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
