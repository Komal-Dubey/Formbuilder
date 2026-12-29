import { FieldInput } from "@/components/form/field-input";
import { getLabel } from "@/lib/fields";
import type { Field } from "@/lib/types";

type Props = {
  field: Field;
  number?: number;
  value?: string | string[];
  error?: string;
  onChange: (value: string | string[]) => void;
};

const GROUPS = ["radio", "checkbox", "rating"];

export function FieldBlock({ field, number, value, error, onChange }: Props) {
  const isGroup = GROUPS.includes(field.type);
  const Wrapper = isGroup ? "fieldset" : "div";
  const labelClass = "mb-3 flex w-full gap-2.5 font-medium";

  const label = (
    <>
      {number && <span className="shrink-0 text-primary">{number}.</span>}
      <span className="min-w-0 break-words">
        {getLabel(field)}
        {field.required && <span className="text-destructive"> *</span>}
      </span>
    </>
  );

  return (
    <Wrapper className="min-w-0" data-field={field.id}>
      {isGroup ? (
        <legend className={labelClass}>{label}</legend>
      ) : (
        <label htmlFor={field.id} className={labelClass}>
          {label}
        </label>
      )}
      <FieldInput
        field={field}
        value={value}
        hasError={Boolean(error)}
        onChange={onChange}
      />
      {error && (
        <p
          id={`${field.id}-error`}
          role="alert"
          className="mt-1.5 text-sm text-destructive"
        >
          {error}
        </p>
      )}
    </Wrapper>
  );
}
