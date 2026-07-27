"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DeleteAction } from "@/components/ui/ConfirmDialog";
import { Badge } from "@/components/ui/Panel";
import { useToast } from "@/components/ui/Toast";
import { apiFetch } from "@/lib/api";
import { useCollection } from "@/lib/useCollection";

type User = { id: string; name: string; email: string; role: string };

export default function AdminUsersPage() {
  const { data, status, error, reload } = useCollection<User>("/api/admin/users");
  const toast = useToast();
  const [meId, setMeId] = useState<string | null>(null);

  // Loaded separately from the list so the table still renders if this fails —
  // it only suppresses the delete control on your own row.
  useEffect(() => {
    let cancelled = false;
    apiFetch<{ user: User }>("/api/auth/me")
      .then((response) => {
        if (!cancelled) setMeId(response.user.id);
      })
      .catch(() => {
        /* apiFetch already redirects on 401; nothing useful to do here. */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const columns: Column<User>[] = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      value: (row) => row.name,
      render: (row) => (
        <span className="flex items-center gap-sm">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-paper-2 font-outlier text-xs text-ink-3">
            {initials(row.name)}
          </span>
          <span className="font-medium text-ink">{row.name}</span>
          {row.id === meId ? <Badge tone="accent">You</Badge> : null}
        </span>
      ),
    },
    {
      key: "email",
      header: "Email",
      sortable: true,
      value: (row) => row.email,
      render: (row) => <span className="text-ink-2">{row.email}</span>,
    },
    {
      key: "role",
      header: "Role",
      sortable: true,
      value: (row) => row.role,
      render: (row) => (
        <Badge tone={row.role === "SUPER_ADMIN" ? "accent" : "neutral"}>
          {row.role.replace("_", " ")}
        </Badge>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Admin users"
        description="Super admins manage other admin accounts. Editors can manage content but not accounts."
        actions={
          <ButtonLink href="/users/new" icon="plus">
            Add user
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
        searchPlaceholder="Search by name or email"
        emptyTitle="No admin users"
        emptyDescription="At least one super admin account is needed to manage the site."
        emptyAction={
          <ButtonLink href="/users/new" icon="plus">
            Add user
          </ButtonLink>
        }
        rowActions={(row) =>
          // No delete control on your own account. Locking yourself out of the
          // panel is not a mistake a confirmation dialog can undo.
          row.id === meId ? (
            <span className="pr-xs text-xs text-ink-3">Current account</span>
          ) : (
            <DeleteAction
              label={`Delete ${row.name}`}
              title={`Remove ${row.name}?`}
              description={`${row.email} will lose access to the admin panel immediately.`}
              onError={toast.error}
              onDelete={async () => {
                await apiFetch(`/api/admin/users/${row.id}`, { method: "DELETE" });
                toast.success(`${row.name} removed.`);
                reload();
              }}
            />
          )
        }
      />
    </>
  );
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "–";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
