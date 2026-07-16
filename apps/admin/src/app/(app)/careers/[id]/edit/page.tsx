"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { JobForm, type JobValues } from "@/components/admin/JobForm";
import { apiFetch } from "@/lib/api";

export default function EditJobPage() {
  const params = useParams<{ id: string }>();
  const [job, setJob] = useState<JobValues | null>(null);

  useEffect(() => {
    apiFetch<JobValues>(`/api/admin/jobs/${params.id}`).then(setJob).catch(console.error);
  }, [params.id]);

  if (!job) return <p className="text-sm text-ink/50">Loading…</p>;

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Edit opening</h1>
      <JobForm initialValues={job} submitLabel="Save changes" />
    </div>
  );
}
