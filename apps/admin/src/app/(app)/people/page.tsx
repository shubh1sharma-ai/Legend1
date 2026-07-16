"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { apiFetch } from "@/lib/api";

type Person = {
  id: string;
  name: string;
  title: string;
  group: string;
};

const groupLabels: Record<string, string> = {
  LEADERSHIP: "Leadership",
  ADVISORY_BOARD: "Advisory Board",
  TEAM: "Team",
};

export default function AdminPeoplePage() {
  const [people, setPeople] = useState<Person[]>([]);

  async function load() {
    setPeople(await apiFetch<Person[]>("/api/admin/people"));
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function onDelete(id: string) {
    await apiFetch(`/api/admin/people/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-navy-950">People</h1>
        <Link
          href="/people/new"
          className="rounded-sm bg-brass-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brass-400"
        >
          Add person
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-sm border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy-950/5 text-xs uppercase tracking-wide text-ink/60">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Group</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {people.map((person) => (
              <tr key={person.id}>
                <td className="px-4 py-3 font-medium text-navy-950">{person.name}</td>
                <td className="px-4 py-3 text-ink/70">{person.title}</td>
                <td className="px-4 py-3 text-ink/70">
                  {groupLabels[person.group] ?? person.group}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-3">
                    <Link
                      href={`/people/${person.id}/edit`}
                      className="font-semibold text-navy-950 hover:text-brass-500"
                    >
                      Edit
                    </Link>
                    <form
                      action={() => onDelete(person.id)}
                      onSubmit={(e) => {
                        e.preventDefault();
                        onDelete(person.id);
                      }}
                    >
                      <DeleteButton confirmText={`Delete ${person.name}?`} />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {people.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-ink/50">
                  No profiles yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
