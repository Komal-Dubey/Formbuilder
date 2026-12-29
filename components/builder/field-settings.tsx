import { ConditionEditor } from "@/components/builder/condition-editor";
import { OptionsEditor } from "@/components/builder/options-editor";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { hasOptions } from "@/lib/fields";
import type { Field } from "@/lib/types";

type Props = {
  field: Field;
  fields: Field[];
  onChange: (update: Partial<Field>) => void;
};

const NO_PLACEHOLDER = ["radio", "checkbox", "rating", "date"];

export function FieldSettings({ field, fields, onChange }: Props) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="label">Question</Label>
        <Input
          id="label"
          value={field.label}
          maxLength={200}
          onChange={(event) => onChange({ label: event.target.value })}
        />
      </div>

      {!NO_PLACEHOLDER.includes(field.type) && (
        <div className="space-y-2">
          <Label htmlFor="placeholder">Placeholder</Label>
          <Input
            id="placeholder"
            value={field.placeholder}
            maxLength={200}
            onChange={(event) => onChange({ placeholder: event.target.value })}
          />
        </div>
      )}

      {hasOptions(field.type) && (
        <OptionsEditor
          options={field.options}
          onChange={(options) => onChange({ options })}
        />
      )}

      <div className="flex items-center justify-between">
        <Label htmlFor="required">Required</Label>
        <Switch
          id="required"
          checked={field.required}
          onCheckedChange={(required) => onChange({ required })}
        />
      </div>

      <ConditionEditor
        field={field}
        fields={fields}
        onChange={(condition) => onChange({ condition })}
      />
    </div>
  );
}
