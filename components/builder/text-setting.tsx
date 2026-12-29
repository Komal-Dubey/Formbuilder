import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  id: string;
  label: string;
  value: string;
  maxLength: number;
  placeholder?: string;
  multiline?: boolean;
  onChange: (value: string) => void;
};

export function TextSetting({ id, label, multiline, onChange, ...props }: Props) {
  const Control = multiline ? Textarea : Input;

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Control
        id={id}
        onChange={(event: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) =>
          onChange(event.target.value)
        }
        {...props}
      />
    </div>
  );
}
