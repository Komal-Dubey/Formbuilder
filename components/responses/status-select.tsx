"use client";

import { useOptimistic } from "react";
import { useRouter } from "next/navigation";
import { useAction } from "@/hooks/use-action";
import { api } from "@/lib/api";
import { STATUSES, getStatus } from "@/lib/statuses";
import type { ResponseStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = { slug: string; responseId: string; status: ResponseStatus };

export function StatusSelect({ slug, responseId, status }: Props) {
  const router = useRouter();
  const { run } = useAction();
  const [current, setCurrent] = useOptimistic(status);

  const changeStatus = (next: ResponseStatus) =>
    run(async () => {
      setCurrent(next);
      await api.patch(`/forms/${slug}/responses`, { id: responseId, status: next });
      router.refresh();
    });

  return (
    <select
      aria-label="Response status"
      value={current}
      onChange={(event) => changeStatus(event.target.value as ResponseStatus)}
      className={cn(
        "h-8 cursor-pointer rounded-full border-0 px-2.5 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        getStatus(current).className
      )}
    >
      {STATUSES.map(({ id, label }) => (
        <option key={id} value={id} className="bg-popover text-popover-foreground">
          {label}
        </option>
      ))}
    </select>
  );
}
