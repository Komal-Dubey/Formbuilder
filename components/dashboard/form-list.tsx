import { FormRow } from "@/components/dashboard/form-row";
import type { FormSummary } from "@/lib/types";

type Props = { forms: FormSummary[]; emptyText: string };

export function FormList({ forms, emptyText }: Props) {
  if (forms.length === 0) {
    return <p className="py-14 text-center text-muted-foreground">{emptyText}</p>;
  }

  return (
    <ul className="divide-y">
      {forms.map((form) => (
        <FormRow key={form.id} form={form} />
      ))}
    </ul>
  );
}
