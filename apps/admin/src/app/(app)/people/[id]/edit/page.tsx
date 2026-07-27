"use client";

import { useParams } from "next/navigation";
import { RecordEditor } from "@/components/admin/RecordEditor";
import { PersonForm, type PersonFormValues } from "@/components/admin/PersonForm";

export default function EditPersonPage() {
  const params = useParams<{ id: string }>();

  return (
    <RecordEditor<PersonFormValues & { id: string }>
      resource="people"
      id={params.id}
      backHref="/people"
      backLabel="Back to People"
      title={(record) => `Edit ${record.name}`}
      description="Changes appear on the public site within a minute."
    >
      {(record) => <PersonForm initialValues={record} submitLabel="Save changes" />}
    </RecordEditor>
  );
}
