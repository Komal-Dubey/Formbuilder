import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  icon: LucideIcon;
  tint: string;
  value: string | number;
  label: string;
};

export function StatCard({ icon: Icon, tint, value, label }: Props) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <span
        className={cn("flex size-10 items-center justify-center rounded-lg", tint)}
      >
        <Icon className="size-5" aria-hidden />
      </span>
      <p className="mt-4 text-2xl font-semibold">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
