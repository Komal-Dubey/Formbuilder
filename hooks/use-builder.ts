import { useRef, useState } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import { createField, newFieldId } from "@/lib/fields";
import type { Field, FieldType, FormContent } from "@/lib/types";

const MAX_HISTORY = 50;
const TYPING_GAP = 1000;

type History = {
  past: FormContent[];
  present: FormContent;
  future: FormContent[];
};

export function useBuilder(initial: FormContent) {
  const [history, setHistory] = useState<History>({
    past: [],
    present: initial,
    future: [],
  });
  const lastEdit = useRef({ key: "", time: 0 });
  const content = history.present;
  const { fields } = content;

  // Edits with the same key close together count as one undo step
  function change(update: Partial<FormContent>, key = "") {
    const now = Date.now();
    const isSameEdit =
      key !== "" &&
      key === lastEdit.current.key &&
      now - lastEdit.current.time < TYPING_GAP;
    lastEdit.current = { key, time: now };

    setHistory(({ past, present }) => ({
      past: isSameEdit ? past : [...past, present].slice(-MAX_HISTORY),
      present: { ...present, ...update },
      future: [],
    }));
  }

  function undo() {
    lastEdit.current.key = "";
    setHistory(({ past, present, future }) =>
      past.length === 0
        ? { past, present, future }
        : {
            past: past.slice(0, -1),
            present: past[past.length - 1],
            future: [present, ...future],
          }
    );
  }

  function redo() {
    lastEdit.current.key = "";
    setHistory(({ past, present, future }) =>
      future.length === 0
        ? { past, present, future }
        : {
            past: [...past, present],
            present: future[0],
            future: future.slice(1),
          }
    );
  }

  function insertField(field: Field, index: number) {
    change({ fields: fields.toSpliced(index, 0, field) });
    return field.id;
  }

  function addField(type: FieldType, index = fields.length) {
    return insertField(createField(type), index);
  }

  function duplicateField(id: string) {
    const index = fields.findIndex((field) => field.id === id);
    return insertField({ ...fields[index], id: newFieldId() }, index + 1);
  }

  function updateField(id: string, update: Partial<Field>) {
    change(
      {
        fields: fields.map((field) =>
          field.id === id ? { ...field, ...update } : field
        ),
      },
      `${id}-${Object.keys(update)}`
    );
  }

  function removeField(id: string) {
    change({ fields: fields.filter((field) => field.id !== id) });
  }

  function moveField(id: string, overId: string) {
    const from = fields.findIndex((field) => field.id === id);
    const to = fields.findIndex((field) => field.id === overId);
    if (from !== to && to !== -1) change({ fields: arrayMove(fields, from, to) });
  }

  return {
    content,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    change,
    undo,
    redo,
    addField,
    duplicateField,
    updateField,
    removeField,
    moveField,
  };
}

export type BuilderActions = ReturnType<typeof useBuilder>;
