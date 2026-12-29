"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Copy, GitBranch, GripVertical, Trash2 } from "lucide-react";
import { FieldBlock } from "@/components/form/field-block";
import { Button } from "@/components/ui/button";
import { getLabel } from "@/lib/fields";
import type { Field } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  field: Field;
  page: number | null;
  selected: boolean;
  onSelect: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
};

export function CanvasField(props: Props) {
  const { field, page, selected, onSelect, onDuplicate, onRemove } = props;
  const {
    setNodeRef,
    setActivatorNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
    isOver,
    active,
  } = useSortable({ id: field.id });
  const isDropTarget = isOver && active?.data.current?.type;
  const label = getLabel(field);

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn("relative py-1.5", isDragging && "z-10")}
    >
      {page && (
        <p className="pt-2 pb-2 text-sm font-medium text-primary">Page {page}</p>
      )}
      {isDropTarget && (
        <span className="absolute inset-x-0 -top-0.5 h-1 rounded-full bg-primary" />
      )}
      <div
        className={cn(
          "relative flex gap-1 rounded-xl border bg-card p-3 hover:border-primary/50",
          selected && "border-primary ring-3 ring-primary/15 hover:border-primary",
          isDragging && "shadow-lg"
        )}
      >
        <button
          type="button"
          onClick={onSelect}
          aria-label={`Edit ${label}`}
          aria-pressed={selected}
          className="absolute inset-0 rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        />
        <button
          type="button"
          ref={setActivatorNodeRef}
          {...attributes}
          {...listeners}
          aria-label={`Move ${label}`}
          className="relative flex h-10 w-8 shrink-0 cursor-grab! touch-none items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <GripVertical className="size-4" aria-hidden />
        </button>

        <div className="min-w-0 flex-1 pt-2" inert>
          <FieldBlock field={field} onChange={() => {}} />
          {field.condition && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <GitBranch className="size-3.5" aria-hidden />
              Shows only on a certain answer
            </p>
          )}
        </div>

        <div className="relative flex shrink-0 flex-col sm:flex-row">
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Duplicate ${label}`}
            onClick={onDuplicate}
          >
            <Copy />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Delete ${label}`}
            onClick={onRemove}
          >
            <Trash2 />
          </Button>
        </div>
      </div>
    </li>
  );
}
