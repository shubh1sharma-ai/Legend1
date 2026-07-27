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

type Person = {
  id: string;
  name: string;
  title: string;
  group: string;
  slug: string;
  displayOrder: number;
};

const GROUP_LABELS: Record<string, string> = {
  LEADERSHIP: "Leadership",
  ADVISORY_BOARD: "Advisory Board",
  TEAM: "Team",
};

export default function AdminPeoplePage() {
  const { data, status, error, reload } = useCollection<Person>("/api/admin/people");
  const toast = useToast();

  const columns: Column<Person>[] = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      value: (row) => row.name,
      render: (row) => (
        <Link
          href={`/people/${row.id}/edit`}
          className="font-medium text-ink underline decoration-transparent decoration-1 underline-offset-[0.25em] transition-[text-decoration-color] duration-[120ms] ease-out hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {row.name}
        </Link>
      ),
    },
    {
      key: "title",
      header: "Title",
      sortable: true,
      value: (row) => row.title,
      render: (row) => <span className="text-ink-2">{row.title}</span>,
    },
    {
      key: "group",
      header: "Group",
      sortable: true,
      secondary: true,
      value: (row) => GROUP_LABELS[row.group] ?? row.group,
      render: (row) => <Badge>{GROUP_LABELS[row.group] ?? row.group}</Badge>,
    },
    {
      key: "order",
      header: "Order",
      sortable: true,
      secondary: true,
      align: "end",
      value: (row) => row.displayOrder,
      render: (row) => <span className="tnum text-ink-3">{row.displayOrder}</span>,
    },
  ];

  return (
    <>
      <PageHeader
        title="People"
        description="Lawyer profiles shown on the public People page. Display order controls the sequence within each group; lower numbers come first."
        actions={
          <ButtonLink href="/people/new" icon="plus">
            Add person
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
        searchPlaceholder="Search by name or title"
        initialSort={{ key: "order", direction: "asc" }}
        emptyTitle="No profiles yet"
        emptyDescription="Add the firm's lawyers so they appear on the public People page."
        emptyAction={
          <ButtonLink href="/people/new" icon="plus">
            Add person
          </ButtonLink>
        }
        rowActions={(row) => (
          <>
            <Link
              href={`/people/${row.id}/edit`}
              aria-label={`Edit ${row.name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-card text-ink-3 transition-colors duration-[120ms] ease-out hover:bg-paper-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Icon name="pencil" size={16} />
            </Link>
            <DeleteAction
              label={`Delete ${row.name}`}
              title={`Delete ${row.name}?`}
              description="This removes the profile from the public site immediately. It can't be undone."
              onError={toast.error}
              onDelete={async () => {
                await apiFetch(`/api/admin/people/${row.id}`, { method: "DELETE" });
                toast.success(`${row.name} deleted.`);
                reload();
              }}
            />
          </>
        )}
      />
    </>
  );
}
