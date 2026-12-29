import { Check } from "lucide-react";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { THEMES } from "@/lib/themes";
import type { Theme } from "@/lib/types";

type Props = { theme: Theme; onChange: (theme: Theme) => void };

const MODES = {
  classic: "All on one page",
  pages: "A few questions per page",
  steps: "One question at a time",
};
const PAGE_SIZES = [2, 3, 4, 5, 6, 7, 8, 9, 10];

export function DesignSettings({ theme, onChange }: Props) {
  const change = (update: Partial<Theme>) => onChange({ ...theme, ...update });

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Color</legend>
        <div className="flex flex-wrap gap-2">
          {THEMES.map(({ id, label, color }) => (
            <button
              key={id}
              type="button"
              aria-label={label}
              aria-pressed={theme.color === id}
              style={{ backgroundColor: color }}
              onClick={() => change({ color: id })}
              className="flex size-10 items-center justify-center rounded-lg text-white outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {theme.color === id && <Check className="size-5" aria-hidden />}
            </button>
          ))}
        </div>
      </fieldset>

      <Choice
        id="mode"
        label="Questions"
        value={theme.mode}
        options={MODES}
        onChange={(mode) => change({ mode })}
      />
      {theme.mode === "pages" && (
        <div className="space-y-2">
          <Label htmlFor="per-page">Questions on each page</Label>
          <NativeSelect
            id="per-page"
            className="w-full"
            value={theme.perPage}
            onChange={(event) => change({ perPage: Number(event.target.value) })}
          >
            {PAGE_SIZES.map((size) => (
              <NativeSelectOption key={size} value={size}>
                {size}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
      )}
    </div>
  );
}

type ChoiceProps<T extends string> = {
  id: string;
  label: string;
  value: T;
  options: Record<T, string>;
  onChange: (value: T) => void;
};

function Choice<T extends string>(props: ChoiceProps<T>) {
  const { id, label, value, options, onChange } = props;

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <NativeSelect
        id={id}
        className="w-full"
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
      >
        {Object.entries<string>(options).map(([key, text]) => (
          <NativeSelectOption key={key} value={key}>
            {text}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  );
}
