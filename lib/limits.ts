import type { HydratedDocument } from "mongoose";
import type { Answers, FormContent } from "@/lib/types";
import type { FormDoc } from "@/models/Form";
import { FormResponse } from "@/models/Response";

type FormRecord = HydratedDocument<FormDoc>;

export async function isFull(form: FormRecord, { options }: FormContent) {
  if (!options.maxResponses) return false;
  const total = await FormResponse.countDocuments({ form: form._id });
  return total >= options.maxResponses;
}

export async function hasAnswered(
  form: FormRecord,
  { fields, options }: FormContent,
  answers: Answers
) {
  const emailField = fields.find((field) => field.type === "email");
  const email = emailField && answers[emailField.id];
  if (!options.uniqueEmail || !email) return false;

  return Boolean(
    await FormResponse.exists({
      form: form._id,
      [`answers.${emailField.id}`]: email,
    })
  );
}
