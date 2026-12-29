"use client";

import { useState } from "react";
import { SortButton } from "@/components/responses/sort-button";
import { StatusSelect } from "@/components/responses/status-select";
import { TimeText } from "@/components/shared/time-text";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatAnswer } from "@/lib/answers";
import { getLabel } from "@/lib/fields";
import { sortRows } from "@/lib/stats";
import type { Field, ResponseRow } from "@/lib/types";

const PAGE_SIZE = 20;

type Props = {
  slug: string;
  fields: Field[];
  rows: ResponseRow[];
  onOpen: (row: ResponseRow) => void;
};

export function ResponseTable({ slug, fields, rows, onOpen }: Props) {
  const [sort, setSort] = useState({ fieldId: "", ascending: false });
  const [currentPage, setPage] = useState(0);

  const sortField = fields.find((field) => field.id === sort.fieldId) ?? null;
  const sorted = sortRows(rows, sortField, sort.ascending);
  const lastPage = Math.max(0, Math.ceil(rows.length / PAGE_SIZE) - 1);
  const page = Math.min(currentPage, lastPage);
  const start = page * PAGE_SIZE;

  function toggleSort(fieldId: string) {
    setSort({ fieldId, ascending: sort.fieldId !== fieldId || !sort.ascending });
    setPage(0);
  }

  function getSort(fieldId: string) {
    const isActive = sort.fieldId === fieldId;
    const direction: "asc" | "desc" = sort.ascending ? "asc" : "desc";
    return {
      direction: isActive ? direction : null,
      onClick: () => toggleSort(fieldId),
    };
  }

  function ariaSort(fieldId: string) {
    if (sort.fieldId !== fieldId) return undefined;
    return sort.ascending ? "ascending" : "descending";
  }

  return (
    <section className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="px-4" aria-sort={ariaSort("")}>
              <SortButton label="Submitted" {...getSort("")} />
            </TableHead>
            <TableHead>Status</TableHead>
            {fields.map((field) => (
              <TableHead key={field.id} aria-sort={ariaSort(field.id)}>
                <SortButton label={getLabel(field)} {...getSort(field.id)} />
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.slice(start, start + PAGE_SIZE).map((row) => (
            <TableRow key={row.id}>
              <TableCell className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => onOpen(row)}
                  className="font-medium text-primary hover:underline"
                >
                  <TimeText value={row.submittedAt} />
                </button>
              </TableCell>
              <TableCell>
                <StatusSelect slug={slug} responseId={row.id} status={row.status} />
              </TableCell>
              {fields.map((field) => (
                <TableCell key={field.id} className="max-w-56 truncate">
                  {formatAnswer(row.answers[field.id]) || "-"}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {rows.length === 0 && (
        <p className="py-10 text-center text-muted-foreground">
          No response matches your filters.
        </p>
      )}

      {lastPage > 0 && (
        <div className="flex items-center justify-between gap-3 border-t p-3 text-sm">
          <span className="text-muted-foreground">
            Page {page + 1} of {lastPage + 1}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              disabled={page === lastPage}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
