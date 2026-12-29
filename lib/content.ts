import { FIELD_TYPES } from "@/lib/fields";
import { THEMES } from "@/lib/themes";
import type { Condition, Field, FormContent, FormOptions, Theme } from "@/lib/types";

type Input = Record<string, unknown>;

const MAX_FIELDS = 100;
const MAX_OPTIONS = 50;
const MAX_RESPONSES = 100000;

function isObject(value: unknown): value is Input {
  return typeof value === "object" && value !== null;
}

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.slice(0, max) : "";
}

function number(value: unknown, min: number, max: number, fallback: number) {
  const result = Math.floor(Number(value));
  return result >= min && result <= max ? result : fallback;
}

function cleanTheme(value: unknown): Theme {
  const theme = isObject(value) ? value : {};
  return {
    color: THEMES.find((item) => item.id === theme.color)?.id ?? THEMES[0].id,
    mode: theme.mode === "steps" || theme.mode === "pages" ? theme.mode : "classic",
    perPage: number(theme.perPage, 2, 10, 4),
  };
}

function cleanOptions(value: unknown): FormOptions {
  const options = isObject(value) ? value : {};
  return {
    buttonText: text(options.buttonText, 40),
    thanksTitle: text(options.thanksTitle, 120),
    thanksText: text(options.thanksText, 500),
    maxResponses: number(options.maxResponses, 1, MAX_RESPONSES, 0),
    uniqueEmail: options.uniqueEmail === true,
  };
}

function cleanCondition(value: unknown): Condition | null {
  if (!isObject(value) || !value.fieldId) return null;
  return { fieldId: text(value.fieldId, 20), value: text(value.value, 200) };
}

function cleanField(value: Input): Field {
  const options = Array.isArray(value.options) ? value.options : [];

  return {
    id: value.id as string,
    type: value.type as Field["type"],
    label: text(value.label, 200),
    placeholder: text(value.placeholder, 200),
    required: value.required === true,
    options: options.slice(0, MAX_OPTIONS).map((option) => text(option, 200)),
    condition: cleanCondition(value.condition),
  };
}

function isValidField(value: unknown): value is Input {
  return (
    isObject(value) &&
    /^[a-z0-9]{1,20}$/.test(String(value.id)) &&
    FIELD_TYPES.some((item) => item.type === value.type)
  );
}

export function cleanContent(input: unknown): FormContent {
  const data = isObject(input) ? input : {};
  const fields = Array.isArray(data.fields) ? data.fields : [];

  return {
    title: text(data.title, 120),
    description: text(data.description, 500),
    fields: fields.filter(isValidField).slice(0, MAX_FIELDS).map(cleanField),
    theme: cleanTheme(data.theme),
    options: cleanOptions(data.options),
  };
}

export function isSameContent(a: FormContent, b: FormContent | null) {
  return JSON.stringify(cleanContent(a)) === JSON.stringify(b && cleanContent(b));
}

export function getTitle(content: FormContent) {
  return content.title.trim() || "Untitled form";
}
