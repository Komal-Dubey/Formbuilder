import { formatAnswer } from "@/lib/answers";
import { fullDate } from "@/lib/dates";
import { getLabel } from "@/lib/fields";
import { getStatus } from "@/lib/statuses";
import type { Field, ResponseRow } from "@/lib/types";

function toCell(value: string) {
  // Stops Excel from running an answer as a formula
  const isFormula = /^[=@\t\r]|^[+-](?![\d\s().-]*$)/.test(value);
  const safe = isFormula ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

export function downloadCsv(title: string, fields: Field[], rows: ResponseRow[]) {
  const lines = [
    ["Submitted", "Status", ...fields.map(getLabel)],
    ...rows.map((row) => [
      fullDate(row.submittedAt),
      getStatus(row.status).label,
      ...fields.map((field) => formatAnswer(row.answers[field.id])),
    ]),
  ].map((line) => line.map(toCell).join(","));

  // \uFEFF makes Excel read Hindi and other scripts correctly
  const file = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = `${title}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}
