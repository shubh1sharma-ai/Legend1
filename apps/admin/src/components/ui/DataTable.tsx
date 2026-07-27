"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import { INPUT_SIZED } from "./Field";
import { EmptyState, ErrorState, Skeleton } from "./Panel";

/**
 * The list surface behind every admin index page.
 *
 * The previous build hand-rolled a `<table>` in each of the eight list pages,
 * with no search, no sorting, no loading state, and an empty state that was a
 * bare row of grey text. Content editors work against these lists all day; a
 * table you cannot filter is the single biggest usability cost in the panel.
 *
 * Search and sort are client-side and deliberately so — these collections are
 * tens of rows, not thousands, and the API has no query parameters for either.
 * If a collection ever outgrows that, this is the seam to move server-side; the
 * page components would not change.
 *
 * Loading, empty, error, and empty-after-search are four different states and
 * are rendered as four different things.
 */

export type Column<T> = {
  key: string;
  header: string;
  /** Cell contents. */
  render: (row: T) => ReactNode;
  /** Value used for sorting and search. Omit to make the column inert. */
  value?: (row: T) => string | number;
  sortable?: boolean;
  /** Hidden below `md` — for columns that are useful but not essential. */
  secondary?: boolean;
  align?: "start" | "end";
  width?: string;
};

type SortState = { key: string; direction: "asc" | "desc" } | null;

export function DataTable<T>({
  rows,
  columns,
  getRowKey,
  status = "ready",
  errorMessage,
  onRetry,
  searchPlaceholder = "Search",
  emptyTitle,
  emptyDescription,
  emptyAction,
  rowActions,
  initialSort,
}: {
  rows: T[];
  columns: Column<T>[];
  getRowKey: (row: T) => string;
  status?: "loading" | "ready" | "error";
  errorMessage?: string;
  onRetry?: () => void;
  searchPlaceholder?: string;
  emptyTitle: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  rowActions?: (row: T) => ReactNode;
  initialSort?: SortState;
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortState>(initialSort ?? null);

  const searchable = useMemo(() => columns.filter((column) => column.value), [columns]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = needle
      ? rows.filter((row) =>
          searchable.some((column) =>
            String(column.value?.(row) ?? "")
              .toLowerCase()
              .includes(needle)
          )
        )
      : rows;

    if (!sort) return filtered;
    const column = columns.find((entry) => entry.key === sort.key);
    if (!column?.value) return filtered;

    // Copy before sorting — never mutate the array handed in by the caller.
    return [...filtered].sort((a, b) => {
      const left = column.value!(a);
      const right = column.value!(b);
      const result =
        typeof left === "number" && typeof right === "number"
          ? left - right
          : String(left).localeCompare(String(right), undefined, { numeric: true });
      return sort.direction === "asc" ? result : -result;
    });
  }, [rows, query, sort, columns, searchable]);

  function toggleSort(key: string) {
    setSort((current) =>
      current?.key === key
        ? current.direction === "asc"
          ? { key, direction: "desc" }
          : null
        : { key, direction: "asc" }
    );
  }

  const showToolbar = status === "ready" && (rows.length > 0 || query.length > 0);

  return (
    <div className="overflow-hidden rounded-card border border-rule bg-paper-3">
      {showToolbar ? (
        <div className="flex flex-wrap items-center gap-md border-b border-rule px-lg py-sm">
          <div className="relative min-w-0 flex-1 sm:max-w-xs">
            <Icon
              name="search"
              size={15}
              className="pointer-events-none absolute left-sm top-1/2 -translate-y-1/2 text-ink-3"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className={`${INPUT_SIZED} pl-[2.1rem]`}
            />
          </div>
          <p className="tnum ml-auto shrink-0 font-outlier text-xs text-ink-3">
            {query ? `${visible.length} / ${rows.length}` : `${rows.length}`}
          </p>
        </div>
      ) : null}

      {status === "loading" ? (
        <Skeleton rows={5} />
      ) : status === "error" ? (
        <ErrorState message={errorMessage ?? "Something went wrong."} onRetry={onRetry} />
      ) : rows.length === 0 ? (
        <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />
      ) : visible.length === 0 ? (
        <EmptyState
          icon="search"
          title="No matches"
          description={`Nothing matched “${query}”.`}
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-rule">
                {columns.map((column) => {
                  const active = sort?.key === column.key;
                  const canSort = column.sortable && column.value;
                  return (
                    <th
                      key={column.key}
                      scope="col"
                      style={column.width ? { width: column.width } : undefined}
                      aria-sort={
                        active
                          ? sort!.direction === "asc"
                            ? "ascending"
                            : "descending"
                          : canSort
                            ? "none"
                            : undefined
                      }
                      className={`px-lg py-sm font-outlier text-xs font-medium uppercase tracking-[0.1em] text-ink-3 ${
                        column.secondary ? "hidden md:table-cell" : ""
                      } ${column.align === "end" ? "text-right" : ""}`}
                    >
                      {canSort ? (
                        <button
                          type="button"
                          onClick={() => toggleSort(column.key)}
                          className="group inline-flex items-center gap-2xs rounded-card transition-colors duration-[120ms] ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        >
                          {column.header}
                          {/* The arrow only hints at sortability until the
                              column is actually sorted, so it stays faint. */}
                          <Icon
                            name={
                              active && sort!.direction === "asc" ? "arrow-up" : "arrow-down"
                            }
                            size={12}
                            className={
                              active
                                ? "text-accent-deep"
                                : "opacity-0 transition-opacity duration-[120ms] group-hover:opacity-50 group-focus-visible:opacity-50"
                            }
                          />
                        </button>
                      ) : (
                        column.header
                      )}
                    </th>
                  );
                })}
                {rowActions ? (
                  <th scope="col" className="w-[1%] px-lg py-sm">
                    <span className="sr-only">Actions</span>
                  </th>
                ) : null}
              </tr>
            </thead>

            <tbody>
              {visible.map((row) => (
                <tr
                  key={getRowKey(row)}
                  className="border-b border-rule transition-colors duration-[120ms] ease-out last:border-b-0 hover:bg-paper-2"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={`px-lg py-sm align-middle ${
                        column.secondary ? "hidden md:table-cell" : ""
                      } ${column.align === "end" ? "text-right" : ""}`}
                    >
                      {column.render(row)}
                    </td>
                  ))}
                  {rowActions ? (
                    <td className="px-lg py-sm text-right">
                      <div className="flex items-center justify-end gap-2xs">
                        {rowActions(row)}
                      </div>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
