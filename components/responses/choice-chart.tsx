import { getLabel } from "@/lib/fields";
import { countChoices } from "@/lib/stats";
import type { Field, ResponseRow } from "@/lib/types";

type Props = { field: Field; rows: ResponseRow[] };

export function ChoiceChart({ field, rows }: Props) {
  const choices = countChoices(field, rows);
  const top = Math.max(...choices.map((item) => item.total), 1);

  return (
    <section className="min-w-0 rounded-xl border bg-card p-4 sm:p-5">
      <h2 className="font-semibold break-words">{getLabel(field)}</h2>
      <ul className="mt-4 space-y-3 text-sm">
        {choices.map(({ choice, total }, index) => (
          <li key={index}>
            <div className="flex justify-between gap-3">
              <span className="min-w-0 break-words">
                {field.type === "rating" ? `${choice} out of 5` : choice}
              </span>
              <span className="font-medium">{total}</span>
            </div>
            <div className="mt-1 h-2 rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${(total / top) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
