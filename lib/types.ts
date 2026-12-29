export type FieldType =
  | "text"
  | "textarea"
  | "email"
  | "number"
  | "phone"
  | "date"
  | "dropdown"
  | "radio"
  | "checkbox"
  | "rating";

export type Condition = { fieldId: string; value: string };

export type Field = {
  id: string;
  type: FieldType;
  label: string;
  placeholder: string;
  required: boolean;
  options: string[];
  condition: Condition | null;
};

export type Theme = {
  color: string;
  mode: "classic" | "pages" | "steps";
  perPage: number;
};

export type FormOptions = {
  buttonText: string;
  thanksTitle: string;
  thanksText: string;
  maxResponses: number;
  uniqueEmail: boolean;
};

export type FormContent = {
  title: string;
  description: string;
  fields: Field[];
  theme: Theme;
  options: FormOptions;
};

export type Answers = Record<string, string | string[]>;

export type FormState = "draft" | "live" | "expired";

export type FormDetails = {
  slug: string;
  draft: FormContent;
  published: FormContent | null;
  state: FormState;
  path: string;
  expiresAt: string | null;
  duration: string;
};

export type FormSummary = {
  id: string;
  slug: string;
  title: string;
  state: FormState;
  path: string;
  expiresAt: string | null;
  updatedAt: string;
  responses: number;
};

export type ResponseStatus = "new" | "reviewed" | "shortlisted" | "rejected";

export type ResponseRow = {
  id: string;
  status: ResponseStatus;
  submittedAt: string;
  answers: Answers;
};
