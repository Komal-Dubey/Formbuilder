import { ChoiceList } from "@/components/form/choice-list";
import { RatingInput } from "@/components/form/rating-input";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import type { Field } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  field: Field;
  value: string | string[] | undefined;
  hasError?: boolean;
  onChange: (value: string | string[]) => void;
};

const INPUT_TYPES: Partial<Record<Field["type"], string>> = {
  email: "email",
  phone: "tel",
  date: "date",
};

export function FieldInput({ field, value, hasError, onChange }: Props) {
  const text = typeof value === "string" ? value : "";
  const list = Array.isArray(value) ? value : [];

  function toggle(option: string) {
    onChange(
      list.includes(option)
        ? list.filter((item) => item !== option)
        : [...list, option]
    );
  }

  const box = "bg-primary/5 border-primary/20 dark:bg-primary/5";
  const shared = {
    id: field.id,
    value: text,
    "aria-invalid": hasError || undefined,
    "aria-describedby": hasError ? `${field.id}-error` : undefined,
  };

  switch (field.type) {
    case "textarea":
      return (
        <Textarea
          {...shared}
          rows={4}
          className={cn(box, "text-base")}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      );
    case "dropdown":
      return (
        <NativeSelect
          {...shared}
          className="w-full [&_select]:h-12 [&_select]:border-primary/20 [&_select]:bg-primary/5"
          onChange={(event) => onChange(event.target.value)}
        >
          <NativeSelectOption value="">
            {field.placeholder || "Select an option"}
          </NativeSelectOption>
          {field.options.map((option, index) => (
            <NativeSelectOption key={index} value={option}>
              {option}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      );
    case "radio":
      return (
        <ChoiceList
          id={field.id}
          type="radio"
          options={field.options}
          selected={[text]}
          onToggle={onChange}
        />
      );
    case "checkbox":
      return (
        <ChoiceList
          id={field.id}
          type="checkbox"
          options={field.options}
          selected={list}
          onToggle={toggle}
        />
      );
    case "rating":
      return <RatingInput id={field.id} value={text} onChange={onChange} />;
    default:
      return (
        <Input
          {...shared}
          className={cn(box, "h-12 text-base")}
          type={INPUT_TYPES[field.type] ?? "text"}
          inputMode={field.type === "number" ? "decimal" : undefined}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      );
  }
}
