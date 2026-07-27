"use client";

import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DeleteAction } from "@/components/ui/ConfirmDialog";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Panel";
import { useToast } from "@/components/ui/Toast";
import { apiFetch } from "@/lib/api";
import { useCollection } from "@/lib/useCollection";

type Job = {
  id: string;
  title: string;
  type: string;
  location: string;
  active: boolean;
};

export default function AdminCareersPage() {
  const { data, status, error, reload } = useCollection<Job>("/api/admin/jobs");
  const toast = useToast();

  const columns: Column<Job>[] = [
    {
      key: "title",
      header: "Role",
      sortable: true,
      value: (row) => row.title,
      render: (row) => (
        <Link
          href={`/careers/${row.id}/edit`}
          className="font-medium text-ink underline decoration-transparent decoration-1 underline-offset-[0.25em] transition-[text-decoration-color] duration-[120ms] ease-out hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {row.title}
        </Link>
      ),
    },
    {
      key: "type",
      header: "Type",
      sortable: true,
      secondary: true,
      value: (row) => row.type,
      render: (row) => <span className="text-ink-2">{row.type}</span>,
    },
    {
      key: "location",
      header: "Location",
      sortable: true,
      secondary: true,
      value: (row) => row.location,
      render: (row) => <span className="text-ink-2">{row.location}</span>,
    },
    {
      key: "active",
      header: "Status",
      sortable: true,
      value: (row) => (row.active ? "Open" : "Closed"),
      render: (row) => (
        <Badge tone={row.active ? "success" : "neutral"}>
          {row.active ? "Open" : "Closed"}
        </Badge>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Careers"
        description="Job openings on the public Careers page. Only roles marked Open are shown there."
        actions={
          <ButtonLink href="/careers/new" icon="plus">
            Add opening
          </ButtonLink>
        }
      />

      <DataTable
        rows={data}
        columns={columns}
        status={status}
        errorMessage={error ?? undefined}
        onRetry={reload}
        getRowKey={(row) => row.id}
        searchPlaceholder="Search by role or location"
        emptyTitle="No openings yet"
        emptyDescription="The public Careers page invites speculative applications while this is empty."
        emptyAction={
          <ButtonLink href="/careers/new" icon="plus">
            Add opening
          </ButtonLink>
        }
        rowActions={(row) => (
          <>
            <Link
              href={`/careers/${row.id}/edit`}
              aria-label={`Edit ${row.title}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-card text-ink-3 transition-colors duration-[120ms] ease-out hover:bg-paper-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Icon name="pencil" size={16} />
            </Link>
            <DeleteAction
              label={`Delete ${row.title}`}
              title={`Delete “${row.title}”?`}
              description="The opening is removed from the public Careers page immediately."
              onError={toast.error}
              onDelete={async () => {
                await apiFetch(`/api/admin/jobs/${row.id}`, { method: "DELETE" });
                toast.success("Opening deleted.");
                reload();
              }}
            />
          </>
        )}
      />
    </>
  );
}
