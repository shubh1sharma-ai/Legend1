"use client";

import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DeleteAction } from "@/components/ui/ConfirmDialog";
import { Icon } from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import { apiFetch, mediaUrl } from "@/lib/api";
import { useCollection } from "@/lib/useCollection";

type Row = {
  id: string;
  name: string;
  sector: string | null;
  logoUrl?: string | null;
  websiteUrl?: string | null;
};

export default function AdminClientsPage() {
  const { data, status, error, reload } = useCollection<Row>("/api/admin/clients");
  const toast = useToast();

  const columns: Column<Row>[] = [
    {
      key: "logo",
      header: "Logo",
      width: "5rem",
      render: (row) => {
        const src = mediaUrl(row.logoUrl);
        return (
          <div className="grid h-9 w-14 place-items-center rounded-card border border-rule bg-paper-2">
            {src ? (
              <Image
                src={src}
                alt=""
                width={48}
                height={28}
                unoptimized
                className="max-h-7 w-auto object-contain"
              />
            ) : (
              <Icon name="image" size={14} className="text-ink-3" />
            )}
          </div>
        );
      },
    },
    {
      key: "name",
      header: "Name",
      sortable: true,
      value: (row) => row.name,
      render: (row) => (
        <Link
          href={`/clients/${row.id}/edit`}
          className="font-medium text-ink underline decoration-transparent decoration-1 underline-offset-[0.25em] transition-[text-decoration-color] duration-[120ms] ease-out hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {row.name}
        </Link>
      ),
    },
    {
      key: "sector",
      header: "Sector",
      sortable: true,
      value: (row) => row.sector ?? "",
      render: (row) =>
        row.sector ? (
          <span className="text-ink-2">{row.sector}</span>
        ) : (
          <span className="text-ink-3">—</span>
        ),
    },
    {
      key: "website",
      header: "Website",
      secondary: true,
      value: (row) => row.websiteUrl ?? "",
      render: (row) =>
        row.websiteUrl ? (
          <a
            href={row.websiteUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2xs text-ink-2 transition-colors duration-[120ms] ease-out hover:text-accent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            {safeHost(row.websiteUrl)}
            <Icon name="external-link" size={13} />
          </a>
        ) : (
          <span className="text-ink-3">—</span>
        ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Clients"
        description="Logos for the public Clients page. A client without a logo is shown as its name set in the display face — never a placeholder box."
        actions={
          <ButtonLink href="/clients/new" icon="plus">
            Add client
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
        searchPlaceholder="Search by name or sector"
        emptyTitle="No clients yet"
        emptyDescription="Add clients you have permission to name publicly."
        emptyAction={
          <ButtonLink href="/clients/new" icon="plus">
            Add client
          </ButtonLink>
        }
        rowActions={(row) => (
          <>
            <Link
              href={`/clients/${row.id}/edit`}
              aria-label={`Edit ${row.name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-card text-ink-3 transition-colors duration-[120ms] ease-out hover:bg-paper-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Icon name="pencil" size={16} />
            </Link>
            <DeleteAction
              label={`Delete ${row.name}`}
              title={`Delete ${row.name}?`}
              description="The client and its logo are removed from the public site."
              onError={toast.error}
              onDelete={async () => {
                await apiFetch(`/api/admin/clients/${row.id}`, { method: "DELETE" });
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

/** `new URL` throws on a malformed value, and CMS input is not to be trusted. */
function safeHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
