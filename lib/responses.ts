import type { HydratedDocument } from "mongoose";
import type { Field, ResponseRow } from "@/lib/types";
import type { FormDoc } from "@/models/Form";
import { FormResponse } from "@/models/Response";

export const MAX_ROWS = 2000;

export async function getResponses(form: HydratedDocument<FormDoc>) {
  const [docs, total] = await Promise.all([
    FormResponse.find({ form: form._id })
      .sort({ createdAt: -1 })
      .limit(MAX_ROWS)
      .lean(),
    FormResponse.countDocuments({ form: form._id }),
  ]);

  const rows: ResponseRow[] = docs.map((doc) => ({
    id: String(doc._id),
    status: doc.status ?? "new",
    submittedAt: doc.createdAt.toISOString(),
    answers: doc.answers,
  }));
  const fields: Field[] = [
    ...(form.published?.fields ?? []),
    ...form.removedFields,
  ];

  return { rows, total, fields };
}
