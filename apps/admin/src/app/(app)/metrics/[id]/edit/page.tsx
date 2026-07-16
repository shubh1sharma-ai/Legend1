"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { MetricForm, type MetricValues } from "@/components/admin/MetricForm";
import { apiFetch } from "@/lib/api";

export default function EditMetricPage() {
  const params = useParams<{ id: string }>();
  const [metric, setMetric] = useState<MetricValues | null>(null);

  useEffect(() => {
    apiFetch<MetricValues[]>("/api/admin/metrics")
      .then((rows) => setMetric(rows.find((r) => r.id === params.id) ?? null))
      .catch(console.error);
  }, [params.id]);

  if (!metric) return <p className="text-sm text-ink/50">Loading…</p>;

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Edit metric</h1>
      <MetricForm initialValues={metric} submitLabel="Save changes" />
    </div>
  );
}
