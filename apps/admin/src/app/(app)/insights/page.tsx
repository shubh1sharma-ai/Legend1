"use client";

import Link from "next/link";
import { useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button, ButtonLink } from "@/components/ui/Button";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DeleteAction } from "@/components/ui/ConfirmDialog";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Panel";
import { useToast } from "@/components/ui/Toast";
import { apiFetch } from "@/lib/api";
import { useCollection } from "@/lib/useCollection";

type Insight = {
  id: string;
  title: string;
  category: string;
  published: boolean;
};

export default function AdminInsightsPage() {
  const { data, status, error, reload } = useCollection<Insight>("/api/admin/insights");
  const toast = useToast();
  // Which row's publish toggle is in flight — so only that button spins.
  const [pending, setPending] = useState<string | null>(null);

  async function togglePublish(row: Insight) {
    setPending(row.id);
    try {
      // PATCH, matching apps/api/src/routes/admin.ts:302.
      await apiFetch(`/api/admin/insights/${row.id}/publish`, {
        method: "PATCH",
        body: JSON.stringify({ published: !row.published }),
      });
      // Publishing changes what the public site shows, which the editor cannot
      // see from here — one of the few cases that earns a toast.
      toast.success(
        row.published ? `“${row.title}” unpublished.` : `“${row.title}” is now live.`
      );
      reload();
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Could not change status");
    } finally {
      setPending(null);
    }
  }

  const columns: Column<Insight>[] = [
    {
      key: "title",
      header: "Title",
      sortable: true,
      value: (row) => row.title,
      render: (row) => (
        <Link
          href={`/insights/${row.id}/edit`}
          className="font-medium text-ink underline decoration-transparent decoration-1 underline-offset-[0.25em] transition-[text-decoration-color] duration-[120ms] ease-out hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {row.title}
        </Link>
      ),
    },
    {
      key: "category",
      header: "Category",
      sortable: true,
      secondary: true,
      value: (row) => row.category,
      render: (row) => <span className="text-ink-2">{row.category}</span>,
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      value: (row) => (row.published ? "Published" : "Draft"),
      render: (row) => (
        <Badge tone={row.published ? "success" : "neutral"}>
          {row.published ? "Published" : "Draft"}
        </Badge>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Insights"
        description="Articles for the public Insights page. Drafts stay hidden until you publish them."
        actions={
          <ButtonLink href="/insights/new" icon="plus">
            New article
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
        searchPlaceholder="Search by title or category"
        emptyTitle="No articles yet"
        emptyDescription="Write an article to fill the public Insights index."
        emptyAction={
          <ButtonLink href="/insights/new" icon="plus">
            New article
          </ButtonLink>
        }
        rowActions={(row) => (
          <>
            <Button
              size="sm"
              variant="ghost"
              state={pending === row.id ? "loading" : "idle"}
              onClick={() => togglePublish(row)}
              icon={row.published ? "eye-off" : "eye"}
            >
              {row.published ? "Unpublish" : "Publish"}
            </Button>
            <Link
              href={`/insights/${row.id}/edit`}
              aria-label={`Edit ${row.title}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-card text-ink-3 transition-colors duration-[120ms] ease-out hover:bg-paper-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Icon name="pencil" size={16} />
            </Link>
            <DeleteAction
              label={`Delete ${row.title}`}
              title={`Delete “${row.title}”?`}
              description="The article and its cover image are removed permanently."
              onError={toast.error}
              onDelete={async () => {
                await apiFetch(`/api/admin/insights/${row.id}`, { method: "DELETE" });
                toast.success("Article deleted.");
                reload();
              }}
            />
          </>
        )}
      />
    </>
  );
}
