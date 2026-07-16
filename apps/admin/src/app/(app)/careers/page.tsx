"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { apiFetch } from "@/lib/api";

type Job = {
  id: string;
  title: string;
  type: string;
  location: string;
  active: boolean;
};

export default function CareersAdminPage() {
  const [jobs, setJobs] = useState<Job[]>([]);

  async function load() {
    setJobs(await apiFetch<Job[]>("/api/admin/jobs"));
  }

  useEffect(() => {
    load().catch(console.error);
  }, []);

  async function onDelete(id: string) {
    await apiFetch(`/api/admin/jobs/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-navy-950">Careers</h1>
        <Link
          href="/careers/new"
          className="rounded-sm bg-brass-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brass-400"
        >
          Add opening
        </Link>
      </div>
      <div className="mt-8 overflow-hidden rounded-sm border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy-950/5 text-xs uppercase tracking-wide text-ink/60">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {jobs.map((job) => (
              <tr key={job.id}>
                <td className="px-4 py-3 font-medium text-navy-950">{job.title}</td>
                <td className="px-4 py-3 text-ink/70">{job.type}</td>
                <td className="px-4 py-3 text-ink/70">{job.location}</td>
                <td className="px-4 py-3 text-ink/70">{job.active ? "Active" : "Hidden"}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-3">
                    <Link href={`/careers/${job.id}/edit`} className="font-semibold text-navy-950 hover:text-brass-500">
                      Edit
                    </Link>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        onDelete(job.id);
                      }}
                    >
                      <DeleteButton confirmText={`Delete ${job.title}?`} />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {jobs.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-ink/50">
                  No openings yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
