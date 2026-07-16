"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { InsightForm, type InsightFormValues } from "@/components/admin/InsightForm";
import { apiFetch } from "@/lib/api";

export default function EditInsightPage() {
  const params = useParams<{ id: string }>();
  const [insight, setInsight] = useState<InsightFormValues | null>(null);

  useEffect(() => {
    apiFetch<InsightFormValues & { id: string }>(`/api/admin/insights/${params.id}`)
      .then((data) => setInsight({ ...data, id: data.id }))
      .catch(console.error);
  }, [params.id]);

  if (!insight) return <p className="text-sm text-ink/60">Loading…</p>;

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Edit {insight.title}</h1>
      <InsightForm initialValues={insight} submitLabel="Save changes" />
    </div>
  );
}
