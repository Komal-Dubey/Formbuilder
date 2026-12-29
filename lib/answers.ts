import { getChoices } from "@/lib/fields";
import type { Answers, Field, FormContent } from "@/lib/types";

function isConditionMet(field: Field, source: Field, answers: Answers) {
  const { value } = field.condition!;
  if (!getChoices(source).includes(value)) return true;

  const answer = answers[source.id];
  return Array.isArray(answer) ? answer.includes(value) : answer === value;
}

export function getVisibleFields(fields: Field[], answers: Answers) {
  const visible: Field[] = [];

  fields.forEach((field, index) => {
    const source = fields
      .slice(0, index)
      .find((item) => item.id === field.condition?.fieldId);

    if (
      !source ||
      (visible.includes(source) && isConditionMet(field, source, answers))
    ) {
      visible.push(field);
    }
  });

  return visible;
}

export function getPages({ fields, theme }: FormContent, answers: Answers) {
  const visible = getVisibleFields(fields, answers);
  if (theme.mode === "classic") return [visible];

  const size = theme.mode === "steps" ? 1 : theme.perPage;
  const pages: Field[][] = [];
  for (let start = 0; start < fields.length; start += size) {
    const page = fields.slice(start, start + size);
    const shown = page.filter((field) => visible.includes(field));
    if (shown.length > 0) pages.push(shown);
  }
  return pages;
}

export function isEmpty(answer: unknown) {
  return Array.isArray(answer) ? answer.length === 0 : !String(answer ?? "").trim();
}

function checkText(field: Field, answer: string) {
  if (answer.length > 5000) return "This answer is too long";

  switch (field.type) {
    case "email":
      return /^\S+@\S+\.\S+$/.test(answer.trim()) ? "" : "Enter a valid email";
    case "phone":
      return /^\+?[\d\s()-]{7,20}$/.test(answer.trim())
        ? ""
        : "Enter a valid phone number";
    case "number":
      return Number.isFinite(Number(answer)) ? "" : "Enter a number";
    case "date":
      return /^\d{4}-\d{2}-\d{2}$/.test(answer) ? "" : "Pick a date";
    case "dropdown":
    case "radio":
    case "rating":
      return getChoices(field).includes(answer) ? "" : "Pick one of the options";
    default:
      return "";
  }
}

export function getError(field: Field, answer: unknown) {
  if (isEmpty(answer)) return field.required ? "This question is required" : "";

  if (field.type === "checkbox") {
    const isValid =
      Array.isArray(answer) &&
      answer.every((item) => field.options.includes(item));
    return isValid ? "" : "Pick from the options";
  }

  return typeof answer === "string" ? checkText(field, answer) : "Invalid answer";
}

export function getErrors(fields: Field[], answers: Answers) {
  const errors: Record<string, string> = {};
  for (const field of fields) {
    const error = getError(field, answers[field.id]);
    if (error) errors[field.id] = error;
  }
  return errors;
}

export function pickAnswers(fields: Field[], answers: Answers) {
  const picked: Answers = {};
  for (const field of fields) {
    const answer = answers[field.id];
    if (isEmpty(answer)) continue;
    const value = Array.isArray(answer) ? answer : answer.trim();
    picked[field.id] = field.type === "email" ? String(value).toLowerCase() : value;
  }
  return picked;
}

export function formatAnswer(answer: string | string[] | undefined) {
  return Array.isArray(answer) ? answer.join(", ") : (answer ?? "");
}
