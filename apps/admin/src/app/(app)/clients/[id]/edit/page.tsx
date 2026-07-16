"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ClientForm, type ClientValues } from "@/components/admin/ClientForm";
import { apiFetch } from "@/lib/api";

export default function EditClientPage() {
  const params = useParams<{ id: string }>();
  const [row, setRow] = useState<ClientValues | null>(null);

  useEffect(() => {
    apiFetch<ClientValues>(`/api/admin/clients/${params.id}`).then(setRow).catch(console.error);
  }, [params.id]);

  if (!row) return <p className="text-sm text-ink/50">Loading…</p>;

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Edit client</h1>
      <ClientForm initialValues={row} submitLabel="Save changes" />
    </div>
  );
}
