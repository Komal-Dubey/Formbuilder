import { getChoices } from "@/lib/fields";
import type { Field, ResponseRow } from "@/lib/types";

const MAX_DAYS = 30;

function dayKey(date: Date) {
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function countByDay(values: string[]) {
  if (values.length === 0) return [];

  const dates = values.map((value) => new Date(value));
  const counts = new Map<string, number>();
  for (const date of dates) {
    counts.set(dayKey(date), (counts.get(dayKey(date)) ?? 0) + 1);
  }

  const times = dates.map((date) => date.getTime());
  const day = new Date(Math.max(...times));
  const first = new Date(Math.min(...times)).setHours(0, 0, 0, 0);

  const days = [];
  while (day.getTime() >= first && days.length < MAX_DAYS) {
    days.unshift({ day: dayKey(day), total: counts.get(dayKey(day)) ?? 0 });
    day.setDate(day.getDate() - 1);
  }
  return days;
}

export function countChoices(field: Field, rows: ResponseRow[]) {
  const answers = rows.flatMap((row) => row.answers[field.id] ?? []);
  return getChoices(field).map((choice) => ({
    choice,
    total: answers.filter((answer) => answer === choice).length,
  }));
}

export function sortRows(rows: ResponseRow[], field: Field | null, ascending: boolean) {
  const isNumber = field?.type === "number" || field?.type === "rating";

  function compare(a: ResponseRow, b: ResponseRow) {
    if (!field) return a.submittedAt.localeCompare(b.submittedAt);

    const first = String(a.answers[field.id] ?? "");
    const second = String(b.answers[field.id] ?? "");
    return isNumber
      ? Number(first) - Number(second)
      : first.localeCompare(second);
  }

  return rows.toSorted((a, b) => (ascending ? compare(a, b) : compare(b, a)));
}
