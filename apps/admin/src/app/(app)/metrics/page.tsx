"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { apiFetch } from "@/lib/api";

type Metric = { id: string; key: string; label: string; value: string };

export default function MetricsPage() {
  const [metrics, setMetrics] = useState<Metric[]>([]);

  async function load() {
    setMetrics(await apiFetch<Metric[]>("/api/admin/metrics"));
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function onDelete(id: string) {
    await apiFetch(`/api/admin/metrics/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-navy-950">Metrics</h1>
        <Link
          href="/metrics/new"
          className="rounded-sm bg-brass-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brass-400"
        >
          Add metric
        </Link>
      </div>
      <div className="mt-8 overflow-hidden rounded-sm border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy-950/5 text-xs uppercase tracking-wide text-ink/60">
            <tr>
              <th className="px-4 py-3">Value</th>
              <th className="px-4 py-3">Label</th>
              <th className="px-4 py-3">Key</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {metrics.map((metric) => (
              <tr key={metric.id}>
                <td className="px-4 py-3 font-medium text-navy-950">{metric.value}</td>
                <td className="px-4 py-3 text-ink/70">{metric.label}</td>
                <td className="px-4 py-3 text-ink/50">{metric.key}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-3">
                    <Link href={`/metrics/${metric.id}/edit`} className="font-semibold text-navy-950 hover:text-brass-500">
                      Edit
                    </Link>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        onDelete(metric.id);
                      }}
                    >
                      <DeleteButton confirmText={`Delete ${metric.label}?`} />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {metrics.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-ink/50">
                  No metrics yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
