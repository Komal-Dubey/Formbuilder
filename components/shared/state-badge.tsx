import { Badge } from "@/components/ui/badge";
import type { FormState } from "@/lib/types";

const STATES = {
  draft: { label: "Draft", className: "bg-muted text-muted-foreground" },
  live: { label: "Live", className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" },
  expired: { label: "Expired", className: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300" },
};

export function StateBadge({ state }: { state: FormState }) {
  const { label, className } = STATES[state];
  return <Badge className={className}>{label}</Badge>;
}
