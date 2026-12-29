"use client";

import { useState } from "react";
import {
  type CollisionDetection,
  DndContext,
  type DragEndEvent,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  pointerWithin,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { PaletteTile } from "@/components/builder/palette";
import type { FieldType } from "@/lib/types";

type Props = {
  onAdd: (type: FieldType, overId: string) => void;
  onMove: (id: string, overId: string) => void;
  children: React.ReactNode;
};

// New fields land where the pointer is, existing fields snap to the nearest one
const findTarget: CollisionDetection = (args) => {
  if (args.active.data.current?.type) {
    const hits = pointerWithin(args);
    const fields = hits.filter((hit) => hit.id !== "canvas");
    return fields.length > 0 ? fields : hits;
  }
  return closestCenter({
    ...args,
    droppableContainers: args.droppableContainers.filter(
      (item) => item.id !== "canvas"
    ),
  });
};

export function DragArea({ onAdd, onMove, children }: Props) {
  const [newType, setNewType] = useState<FieldType | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd({ active, over }: DragEndEvent) {
    setNewType(null);
    if (!over) return;

    const type = active.data.current?.type;
    if (type) onAdd(type, String(over.id));
    else onMove(String(active.id), String(over.id));
  }

  return (
    <DndContext
      id="builder"
      sensors={sensors}
      collisionDetection={findTarget}
      onDragStart={({ active }) => setNewType(active.data.current?.type ?? null)}
      onDragCancel={() => setNewType(null)}
      onDragEnd={handleDragEnd}
    >
      {children}
      <DragOverlay dropAnimation={null}>
        {newType && <PaletteTile type={newType} />}
      </DragOverlay>
    </DndContext>
  );
}
