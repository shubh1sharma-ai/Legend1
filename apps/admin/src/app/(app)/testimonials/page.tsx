"use client";

import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DeleteAction } from "@/components/ui/ConfirmDialog";
import { Icon } from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import { apiFetch } from "@/lib/api";
import { useCollection } from "@/lib/useCollection";

type Row = {
  id: string;
  authorName: string;
  authorTitle: string | null;
  quote?: string;
  displayOrder?: number;
};

export default function AdminTestimonialsPage() {
  const { data, status, error, reload } = useCollection<Row>("/api/admin/testimonials");
  const toast = useToast();

  const columns: Column<Row>[] = [
    {
      key: "author",
      header: "Author",
      sortable: true,
      value: (row) => row.authorName,
      render: (row) => (
        <Link
          href={`/testimonials/${row.id}/edit`}
          className="font-medium text-ink underline decoration-transparent decoration-1 underline-offset-[0.25em] transition-[text-decoration-color] duration-[120ms] ease-out hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {row.authorName}
        </Link>
      ),
    },
    {
      key: "title",
      header: "Role",
      sortable: true,
      value: (row) => row.authorTitle ?? "",
      render: (row) =>
        row.authorTitle ? (
          <span className="text-ink-2">{row.authorTitle}</span>
        ) : (
          <span className="text-ink-3">—</span>
        ),
    },
    {
      key: "quote",
      header: "Quote",
      secondary: true,
      value: (row) => row.quote ?? "",
      render: (row) => (
        <span className="line-clamp-1 max-w-[32rem] text-ink-3">{row.quote ?? "—"}</span>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Testimonials"
        description="Client quotes for the public Testimonials page. Only publish quotes you have permission to attribute."
        actions={
          <ButtonLink href="/testimonials/new" icon="plus">
            Add testimonial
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
        searchPlaceholder="Search by author or quote"
        emptyTitle="No testimonials yet"
        emptyDescription="The public Testimonials page shows an empty-state message until you add one."
        emptyAction={
          <ButtonLink href="/testimonials/new" icon="plus">
            Add testimonial
          </ButtonLink>
        }
        rowActions={(row) => (
          <>
            <Link
              href={`/testimonials/${row.id}/edit`}
              aria-label={`Edit testimonial from ${row.authorName}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-card text-ink-3 transition-colors duration-[120ms] ease-out hover:bg-paper-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Icon name="pencil" size={16} />
            </Link>
            <DeleteAction
              label={`Delete testimonial from ${row.authorName}`}
              title={`Delete ${row.authorName}'s testimonial?`}
              description="This removes the quote from the public site immediately."
              onError={toast.error}
              onDelete={async () => {
                await apiFetch(`/api/admin/testimonials/${row.id}`, { method: "DELETE" });
                toast.success("Testimonial deleted.");
                reload();
              }}
            />
          </>
        )}
      />
    </>
  );
}
