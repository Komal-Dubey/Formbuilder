import { DeleteResponse } from "@/components/responses/delete-response";
import { StatusSelect } from "@/components/responses/status-select";
import { TimeText } from "@/components/shared/time-text";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatAnswer } from "@/lib/answers";
import { getLabel } from "@/lib/fields";
import type { Field, ResponseRow } from "@/lib/types";

type Props = {
  slug: string;
  fields: Field[];
  row: ResponseRow | null;
  onClose: () => void;
};

export function ResponseSheet({ slug, fields, row, onClose }: Props) {
  return (
    <Sheet open={row !== null} onOpenChange={onClose}>
      <SheetContent className="data-[side=right]:w-full">
        {row && (
          <>
            <SheetHeader>
              <SheetTitle>Response</SheetTitle>
              <SheetDescription>
                <TimeText value={row.submittedAt} />
              </SheetDescription>
            </SheetHeader>
            <div className="flex items-center justify-between gap-3 px-4">
              <StatusSelect slug={slug} responseId={row.id} status={row.status} />
              <DeleteResponse slug={slug} responseId={row.id} onDeleted={onClose} />
            </div>
            <dl className="space-y-5 overflow-y-auto px-4 pb-6">
              {fields.map((field) => (
                <div key={field.id}>
                  <dt className="text-muted-foreground">{getLabel(field)}</dt>
                  <dd className="mt-1 text-base break-words whitespace-pre-line">
                    {formatAnswer(row.answers[field.id]) || "No answer"}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
