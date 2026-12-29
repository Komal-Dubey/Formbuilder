import {
  AlignLeft,
  AtSign,
  Calendar,
  ChevronDownSquare,
  CircleDot,
  Hash,
  type LucideIcon,
  Phone,
  SquareCheck,
  Star,
  Type,
} from "lucide-react";
import type { Field, FieldType } from "@/lib/types";

export const FIELD_TYPES: {
  type: FieldType;
  name: string;
  label: string;
  icon: LucideIcon;
}[] = [
  { type: "text", name: "Short text", label: "Your name", icon: Type },
  { type: "textarea", name: "Long text", label: "Tell us more", icon: AlignLeft },
  { type: "email", name: "Email", label: "Email address", icon: AtSign },
  { type: "number", name: "Number", label: "Enter a number", icon: Hash },
  { type: "phone", name: "Phone", label: "Phone number", icon: Phone },
  { type: "date", name: "Date", label: "Pick a date", icon: Calendar },
  { type: "dropdown", name: "Dropdown", label: "Choose from the list", icon: ChevronDownSquare },
  { type: "radio", name: "Single choice", label: "Choose one", icon: CircleDot },
  { type: "checkbox", name: "Checkboxes", label: "Choose all that apply", icon: SquareCheck },
  { type: "rating", name: "Rating", label: "How would you rate us?", icon: Star },
];

export const RATINGS = ["1", "2", "3", "4", "5"];

export function getFieldType(type: FieldType) {
  return FIELD_TYPES.find((item) => item.type === type)!;
}

export function hasOptions(type: FieldType) {
  return type === "dropdown" || type === "radio" || type === "checkbox";
}

export function getChoices(field: Field) {
  if (field.type === "rating") return RATINGS;
  return hasOptions(field.type) ? field.options : [];
}

export function getLabel(field: Field) {
  return field.label.trim() || "Untitled question";
}

export function newFieldId() {
  return Math.random().toString(36).slice(2, 12);
}

export function createField(type: FieldType): Field {
  return {
    id: newFieldId(),
    type,
    label: getFieldType(type).label,
    placeholder: "",
    required: false,
    options: hasOptions(type) ? ["Option 1", "Option 2"] : [],
    condition: null,
  };
}
