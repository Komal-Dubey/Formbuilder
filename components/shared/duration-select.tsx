import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { DURATIONS } from "@/lib/durations";

type Props = { value: string; onChange: (value: string) => void };

export function DurationSelect({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <Label htmlFor="duration">Link stays open for</Label>
      <NativeSelect
        id="duration"
        className="w-full"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {DURATIONS.map(({ id, label }) => (
          <NativeSelectOption key={id} value={id}>
            {label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  );
}
