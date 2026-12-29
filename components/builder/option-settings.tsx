import { TextSetting } from "@/components/builder/text-setting";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { FormOptions } from "@/lib/types";

type Props = {
  options: FormOptions;
  onChange: (options: FormOptions, key: string) => void;
};

export function OptionSettings({ options, onChange }: Props) {
  const change = (update: Partial<FormOptions>) =>
    onChange({ ...options, ...update }, Object.keys(update)[0]);

  return (
    <div className="space-y-5">
      <TextSetting
        id="button-text"
        label="Button text"
        value={options.buttonText}
        maxLength={40}
        placeholder="Submit"
        onChange={(buttonText) => change({ buttonText })}
      />
      <TextSetting
        id="thanks-title"
        label="Thank-you title"
        value={options.thanksTitle}
        maxLength={120}
        placeholder="Thank you"
        onChange={(thanksTitle) => change({ thanksTitle })}
      />
      <TextSetting
        id="thanks-text"
        label="Thank-you message"
        value={options.thanksText}
        maxLength={500}
        placeholder="Your response has been sent."
        multiline
        onChange={(thanksText) => change({ thanksText })}
      />

      <div className="space-y-2">
        <Label htmlFor="max-responses">Close after this many responses</Label>
        <Input
          id="max-responses"
          type="number"
          min={1}
          placeholder="No limit"
          value={options.maxResponses || ""}
          onChange={(event) => change({ maxResponses: Number(event.target.value) })}
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <div>
          <Label htmlFor="unique-email">One response per email</Label>
          <p className="mt-1 text-sm text-muted-foreground">
            Checks the first email question.
          </p>
        </div>
        <Switch
          id="unique-email"
          checked={options.uniqueEmail}
          onCheckedChange={(uniqueEmail) => change({ uniqueEmail })}
        />
      </div>
    </div>
  );
}
