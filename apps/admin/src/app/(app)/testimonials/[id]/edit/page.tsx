"use client";

import { useParams } from "next/navigation";
import { RecordEditor } from "@/components/admin/RecordEditor";
import { TestimonialForm, type TestimonialValues } from "@/components/admin/TestimonialForm";

export default function EditTestimonialPage() {
  const params = useParams<{ id: string }>();

  return (
    <RecordEditor<TestimonialValues & { id: string }>
      resource="testimonials"
      id={params.id}
      backHref="/testimonials"
      backLabel="Back to Testimonials"
      title={(record) => `Edit ${record.authorName}`}
      description="Changes appear on the public site within a minute."
    >
      {(record) => <TestimonialForm initialValues={record} submitLabel="Save changes" />}
    </RecordEditor>
  );
}
