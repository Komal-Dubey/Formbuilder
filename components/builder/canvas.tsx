"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { FilePlus2 } from "lucide-react";
import { CanvasField } from "@/components/builder/canvas-field";
import { getTitle } from "@/lib/content";
import type { FormContent } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  content: FormContent;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onDuplicate: (id: string) => void;
  onRemove: (id: string) => void;
};

export function Canvas(props: Props) {
  const { content, selectedId, onSelect, onDuplicate, onRemove } = props;
  const { setNodeRef, isOver } = useDroppable({ id: "canvas" });
  const { fields, theme } = content;
  const pageSize = theme.mode === "pages" ? theme.perPage : 0;

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "mx-auto flex min-h-full w-full max-w-2xl flex-col rounded-2xl border-2 border-dashed border-input p-3 sm:p-5",
        isOver && "border-primary bg-primary/5"
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(null)}
        className="mb-2 rounded-lg p-3 text-left outline-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className="block text-xl font-semibold tracking-tight break-words">
          {getTitle(content)}
        </span>
        <span className="mt-1 block break-words whitespace-pre-line text-muted-foreground">
          {content.description || "Add a description and pick a theme"}
        </span>
      </button>

      <SortableContext
        items={fields.map((field) => field.id)}
        strategy={verticalListSortingStrategy}
      >
        <ul>
          {fields.map((field, index) => (
            <CanvasField
              key={field.id}
              page={index % pageSize === 0 ? index / pageSize + 1 : null}
              field={field}
              selected={field.id === selectedId}
              onSelect={() => onSelect(field.id)}
              onDuplicate={() => onDuplicate(field.id)}
              onRemove={() => onRemove(field.id)}
            />
          ))}
        </ul>
      </SortableContext>

      {fields.length === 0 && (
        <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
          <FilePlus2 className="size-12 text-primary/50" strokeWidth={1.25} aria-hidden />
          <p className="mt-4 font-medium">
            <span className="hidden lg:inline">Drag fields here to build your form</span>
            <span className="lg:hidden">Tap “Add field” to build your form</span>
          </p>
          <p className="mt-1 hidden text-muted-foreground lg:block">
            or click one in the left panel
          </p>
        </div>
      )}
    </div>
  );
}
