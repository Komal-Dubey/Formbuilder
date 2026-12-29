import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { STATUSES } from "@/lib/statuses";

type Props = { value: string; onChange: (value: string) => void };

export function StatusFilter({ value, onChange }: Props) {
  return (
    <NativeSelect
      aria-label="Filter by status"
      className="w-full sm:w-40"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <NativeSelectOption value="">Any status</NativeSelectOption>
      {STATUSES.map(({ id, label }) => (
        <NativeSelectOption key={id} value={id}>
          {label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}
