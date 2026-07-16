"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { TestimonialForm, type TestimonialValues } from "@/components/admin/TestimonialForm";
import { apiFetch } from "@/lib/api";

export default function EditTestimonialPage() {
  const params = useParams<{ id: string }>();
  const [row, setRow] = useState<TestimonialValues | null>(null);

  useEffect(() => {
    apiFetch<TestimonialValues>(`/api/admin/testimonials/${params.id}`)
      .then(setRow)
      .catch(console.error);
  }, [params.id]);

  if (!row) return <p className="text-sm text-ink/50">Loading…</p>;

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Edit testimonial</h1>
      <TestimonialForm initialValues={row} submitLabel="Save changes" />
    </div>
  );
}
