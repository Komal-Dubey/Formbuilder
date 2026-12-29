import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { getChoices, getLabel } from "@/lib/fields";
import type { Condition, Field } from "@/lib/types";

type Props = {
  field: Field;
  fields: Field[];
  onChange: (condition: Condition | null) => void;
};

export function ConditionEditor({ field, fields, onChange }: Props) {
  const sources = fields
    .slice(0, fields.indexOf(field))
    .filter((item) => getChoices(item).length > 0);
  const source = sources.find((item) => item.id === field.condition?.fieldId);

  function changeSource(id: string) {
    const next = sources.find((item) => item.id === id);
    onChange(next ? { fieldId: id, value: getChoices(next)[0] } : null);
  }

  return (
    <div className="space-y-2">
      <Label htmlFor="condition">Show this question</Label>
      <NativeSelect
        id="condition"
        className="w-full"
        value={source?.id ?? ""}
        onChange={(event) => changeSource(event.target.value)}
      >
        <NativeSelectOption value="">Always</NativeSelectOption>
        {sources.map((item) => (
          <NativeSelectOption key={item.id} value={item.id}>
            When “{getLabel(item)}” is
          </NativeSelectOption>
        ))}
      </NativeSelect>

      {source && (
        <NativeSelect
          aria-label="Answer that shows this question"
          className="w-full"
          value={field.condition!.value}
          onChange={(event) =>
            onChange({ fieldId: source.id, value: event.target.value })
          }
        >
          {!getChoices(source).includes(field.condition!.value) && (
            <NativeSelectOption value={field.condition!.value}>
              Pick an answer
            </NativeSelectOption>
          )}
          {getChoices(source).map((choice, index) => (
            <NativeSelectOption key={index} value={choice}>
              {choice}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      )}

      {sources.length === 0 && (
        <p className="text-sm text-muted-foreground">
          Add a choice or rating question above this one to use this.
        </p>
      )}
    </div>
  );
}
