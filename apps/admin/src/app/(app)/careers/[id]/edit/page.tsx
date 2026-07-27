"use client";

import { useParams } from "next/navigation";
import { RecordEditor } from "@/components/admin/RecordEditor";
import { JobForm, type JobValues } from "@/components/admin/JobForm";

export default function EditJobPage() {
  const params = useParams<{ id: string }>();

  return (
    <RecordEditor<JobValues & { id: string }>
      resource="jobs"
      id={params.id}
      backHref="/careers"
      backLabel="Back to Careers"
      title={(record) => `Edit ${record.title}`}
      description="Changes appear on the public site within a minute."
    >
      {(record) => <JobForm initialValues={record} submitLabel="Save changes" />}
    </RecordEditor>
  );
}
