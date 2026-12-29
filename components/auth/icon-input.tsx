import type { LucideIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = React.ComponentProps<"input"> & {
  id: string;
  label: string;
  icon: LucideIcon;
};

export function IconInput({ id, label, icon: Icon, children, ...props }: Props) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input id={id} name={id} required className="h-12 px-11" {...props} />
        {children}
      </div>
    </div>
  );
}
