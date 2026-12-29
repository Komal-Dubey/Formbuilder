"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { ChoiceChart } from "@/components/responses/choice-chart";
import { DayChart } from "@/components/shared/day-chart";
import { ResponseFilters } from "@/components/responses/response-filters";
import { ResponseSheet } from "@/components/responses/response-sheet";
import { ResponseTable } from "@/components/responses/response-table";
import { StatusFilter } from "@/components/responses/status-filter";
import { Button } from "@/components/ui/button";
import { formatAnswer } from "@/lib/answers";
import { downloadCsv } from "@/lib/csv";
import { getChoices } from "@/lib/fields";
import type { Field, ResponseRow } from "@/lib/types";

type Props = {
  slug: string;
  title: string;
  fields: Field[];
  rows: ResponseRow[];
};

export function ResponsesView({ slug, title, fields, rows }: Props) {
  const [search, setSearch] = useState("");
  const [since, setSince] = useState(0);
  const [status, setStatus] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const openRow = rows.find((row) => row.id === openId) ?? null;

  const query = search.trim().toLowerCase();
  const found = rows.filter(
    (row) =>
      new Date(row.submittedAt).getTime() >= since &&
      (!status || row.status === status) &&
      (!query ||
        Object.values(row.answers).some((answer) =>
          formatAnswer(answer).toLowerCase().includes(query)
        ))
  );
  const choiceFields = fields.filter((field) => getChoices(field).length > 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row">
        <ResponseFilters search={search} onSearch={setSearch} onSince={setSince}>
          <StatusFilter value={status} onChange={setStatus} />
        </ResponseFilters>
        <Button
          variant="outline"
          disabled={found.length === 0}
          onClick={() => downloadCsv(title, fields, found)}
        >
          <Download aria-hidden />
          Export CSV
        </Button>
      </div>

      <ResponseTable
        slug={slug}
        fields={fields}
        rows={found}
        onOpen={(row) => setOpenId(row.id)}
      />

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <DayChart
          title="Responses by day"
          label="Responses"
          dates={found.map((row) => row.submittedAt)}
        />
        {choiceFields.map((field) => (
          <ChoiceChart key={field.id} field={field} rows={found} />
        ))}
      </div>

      <ResponseSheet
        slug={slug}
        fields={fields}
        row={openRow}
        onClose={() => setOpenId(null)}
      />
    </div>
  );
}
