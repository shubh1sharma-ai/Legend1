"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { PersonForm, type PersonFormValues } from "@/components/admin/PersonForm";
import { apiFetch } from "@/lib/api";

export default function EditPersonPage() {
  const params = useParams<{ id: string }>();
  const [person, setPerson] = useState<PersonFormValues | null>(null);

  useEffect(() => {
    apiFetch<PersonFormValues & { id: string }>(`/api/admin/people/${params.id}`)
      .then((data) => setPerson({ ...data, id: data.id }))
      .catch(console.error);
  }, [params.id]);

  if (!person) {
    return <p className="text-sm text-ink/60">Loading…</p>;
  }

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Edit {person.name}</h1>
      <PersonForm initialValues={person} submitLabel="Save changes" />
    </div>
  );
}
