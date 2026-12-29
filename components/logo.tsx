import { Feather } from "lucide-react";

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Feather className="size-4.5" aria-hidden />
      </span>
      <span>
        Form<span className="text-primary">Nest</span>
      </span>
    </span>
  );
}
