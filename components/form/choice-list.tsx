import { cn } from "@/lib/utils";

type Props = {
  id: string;
  type: "radio" | "checkbox";
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
};

const SHORT_OPTION = 24;

export function ChoiceList({ id, type, options, selected, onToggle }: Props) {
  const isShort = options.every((option) => option.length <= SHORT_OPTION);

  return (
    <div className="@container">
      <div className={cn("grid gap-2", isShort && "@md:grid-cols-2")}>
        {options.map((option, index) => (
          <label
            key={index}
            className="group flex min-h-12 cursor-pointer items-center gap-3 rounded-lg bg-primary/5 px-3 py-2 ring-1 ring-primary/15 ring-inset hover:bg-primary/10 has-checked:bg-primary/10 has-checked:ring-2 has-checked:ring-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
          >
            <input
              type={type}
              name={id}
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
              className="sr-only"
            />
            <span
              className={cn(
                "flex size-6 shrink-0 items-center justify-center bg-card text-xs font-semibold text-primary ring-1 ring-primary/30 group-has-checked:bg-primary group-has-checked:text-primary-foreground",
                type === "radio" ? "rounded-full" : "rounded-md"
              )}
              aria-hidden
            >
              {index < 26 ? String.fromCharCode(65 + index) : index + 1}
            </span>
            <span className="min-w-0 text-sm font-medium break-words">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
