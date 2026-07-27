"use client";

import { useParams } from "next/navigation";
import { RecordEditor } from "@/components/admin/RecordEditor";
import { MetricForm, type MetricValues } from "@/components/admin/MetricForm";

export default function EditMetricPage() {
  const params = useParams<{ id: string }>();

  return (
    <RecordEditor<MetricValues & { id: string }>
      resource="metrics"
      id={params.id}
      backHref="/metrics"
      backLabel="Back to Metrics"
      title={(record) => `Edit ${record.label}`}
      description="This figure appears on the homepage exactly as typed."
    >
      {(record) => <MetricForm initialValues={record} submitLabel="Save changes" />}
    </RecordEditor>
  );
}
