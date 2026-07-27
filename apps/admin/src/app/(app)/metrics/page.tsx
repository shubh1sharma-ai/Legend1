"use client";

import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DeleteAction } from "@/components/ui/ConfirmDialog";
import { Icon } from "@/components/ui/Icon";
import { Panel } from "@/components/ui/Panel";
import { useToast } from "@/components/ui/Toast";
import { apiFetch } from "@/lib/api";
import { useCollection } from "@/lib/useCollection";

type Metric = {
  id: string;
  key: string;
  label: string;
  value: string;
  displayOrder: number;
};

/**
 * Metrics — the figures in the homepage stat strip.
 *
 * This is the only place those numbers come from. The homepage used to fall back
 * to hardcoded values ("5 Courts & Tribunals", "1 Office, Pan-India Reach")
 * whenever this table was empty; those were invented and have been removed. With
 * no rows here the strip does not render at all, which is why the page says so
 * explicitly rather than leaving the editor to discover it.
 */
export default function MetricsPage() {
  const { data, status, error, reload } = useCollection<Metric>("/api/admin/metrics");
  const toast = useToast();

  const columns: Column<Metric>[] = [
    {
      key: "value",
      header: "Figure",
      sortable: true,
      width: "8rem",
      value: (row) => row.value,
      render: (row) => (
        <span className="tnum font-display text-lg text-ink opsz-display-s">{row.value}</span>
      ),
    },
    {
      key: "label",
      header: "Label",
      sortable: true,
      value: (row) => row.label,
      render: (row) => (
        <Link
          href={`/metrics/${row.id}/edit`}
          className="font-medium text-ink underline decoration-transparent decoration-1 underline-offset-[0.25em] transition-[text-decoration-color] duration-[120ms] ease-out hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {row.label}
        </Link>
      ),
    },
    {
      key: "key",
      header: "Key",
      sortable: true,
      secondary: true,
      value: (row) => row.key,
      render: (row) => <code className="font-outlier text-xs text-ink-3">{row.key}</code>,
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
        title="Metrics"
        description="The figures in the homepage stat strip. These are the only numbers the homepage will show — nothing is generated or estimated."
        actions={
          <ButtonLink href="/metrics/new" icon="plus">
            Add metric
          </ButtonLink>
        }
      />

      {status === "ready" && data.length > 0 ? (
        <Panel className="mb-md flex items-start gap-sm border-accent/25 bg-accent-soft/50">
          <span className="mt-[1px] shrink-0 text-accent-deep">
            <Icon name="info" size={16} />
          </span>
          <p className="text-pretty text-xs text-ink-2">
            The homepage shows these four across on desktop. Adding more than four is fine —
            they wrap — but the strip reads best at exactly four.
          </p>
        </Panel>
      ) : null}

      <DataTable
        rows={data}
        columns={columns}
        status={status}
        errorMessage={error ?? undefined}
        onRetry={reload}
        getRowKey={(row) => row.id}
        searchPlaceholder="Search by label or key"
        initialSort={{ key: "order", direction: "asc" }}
        emptyTitle="No metrics yet"
        emptyDescription="With no metrics the homepage stat strip does not render at all. Add the figures you can stand behind — years in practice, matters handled, forums appeared before."
        emptyAction={
          <ButtonLink href="/metrics/new" icon="plus">
            Add metric
          </ButtonLink>
        }
        rowActions={(row) => (
          <>
            <Link
              href={`/metrics/${row.id}/edit`}
              aria-label={`Edit ${row.label}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-card text-ink-3 transition-colors duration-[120ms] ease-out hover:bg-paper-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Icon name="pencil" size={16} />
            </Link>
            <DeleteAction
              label={`Delete ${row.label}`}
              title={`Delete “${row.label}”?`}
              description="It disappears from the homepage stat strip immediately."
              onError={toast.error}
              onDelete={async () => {
                await apiFetch(`/api/admin/metrics/${row.id}`, { method: "DELETE" });
                toast.success("Metric deleted.");
                reload();
              }}
            />
          </>
        )}
      />
    </>
  );
}
