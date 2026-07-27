"use client";

import { useParams } from "next/navigation";
import { RecordEditor } from "@/components/admin/RecordEditor";
import { ClientForm, type ClientValues } from "@/components/admin/ClientForm";

export default function EditClientPage() {
  const params = useParams<{ id: string }>();

  return (
    <RecordEditor<ClientValues & { id: string }>
      resource="clients"
      id={params.id}
      backHref="/clients"
      backLabel="Back to Clients"
      title={(record) => `Edit ${record.name}`}
      description="Changes appear on the public site within a minute."
    >
      {(record) => <ClientForm initialValues={record} submitLabel="Save changes" />}
    </RecordEditor>
  );
}
