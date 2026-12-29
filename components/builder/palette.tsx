"use client";

import { useDraggable } from "@dnd-kit/core";
import { FIELD_TYPES } from "@/lib/fields";
import type { FieldType } from "@/lib/types";

type Props = { onAdd: (type: FieldType) => void };

export function Palette({ onAdd }: Props) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {FIELD_TYPES.map(({ type }) => (
        <PaletteItem key={type} type={type} onAdd={onAdd} />
      ))}
    </div>
  );
}

function PaletteItem({ type, onAdd }: Props & { type: FieldType }) {
  const { setNodeRef, listeners } = useDraggable({
    id: `new-${type}`,
    data: { type },
  });

  return (
    <button
      ref={setNodeRef}
      type="button"
      {...listeners}
      onKeyDown={undefined}
      onClick={() => onAdd(type)}
      className="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:cursor-grab! lg:touch-none"
    >
      <PaletteTile type={type} />
    </button>
  );
}

export function PaletteTile({ type }: { type: FieldType }) {
  const { icon: Icon, name } = FIELD_TYPES.find((item) => item.type === type)!;

  return (
    <span className="flex h-11 items-center gap-2 rounded-lg border bg-card px-2.5 text-[0.8125rem] font-medium hover:border-primary hover:text-primary">
      <Icon className="size-4 shrink-0" aria-hidden />
      <span className="truncate">{name}</span>
    </span>
  );
}
