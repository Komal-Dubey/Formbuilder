import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = { options: string[]; onChange: (options: string[]) => void };

export function OptionsEditor({ options, onChange }: Props) {
  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 text-sm font-medium">Options</legend>
      {options.map((option, index) => (
        <div key={index} className="flex gap-1">
          <Input
            aria-label={`Option ${index + 1}`}
            value={option}
            maxLength={200}
            onChange={(event) => onChange(options.with(index, event.target.value))}
          />
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Remove option ${index + 1}`}
            disabled={options.length === 1}
            onClick={() => onChange(options.toSpliced(index, 1))}
          >
            <X />
          </Button>
        </div>
      ))}
      <Button
        variant="outline"
        className="w-full"
        disabled={options.length >= 50}
        onClick={() => onChange([...options, `Option ${options.length + 1}`])}
      >
        <Plus aria-hidden />
        Add option
      </Button>
    </fieldset>
  );
}
