"use client";

import { useParams } from "next/navigation";
import { RecordEditor } from "@/components/admin/RecordEditor";
import { InsightForm, type InsightFormValues } from "@/components/admin/InsightForm";

export default function EditInsightPage() {
  const params = useParams<{ id: string }>();

  return (
    <RecordEditor<InsightFormValues & { id: string }>
      resource="insights"
      id={params.id}
      backHref="/insights"
      backLabel="Back to Insights"
      title={(record) => `Edit ${record.title}`}
      description="Changes appear on the public site within a minute."
    >
      {(record) => <InsightForm initialValues={record} submitLabel="Save changes" />}
    </RecordEditor>
  );
}
