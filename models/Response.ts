import { type Model, Schema, type Types, model, models } from "mongoose";
import { STATUSES } from "@/lib/statuses";
import type { Answers, ResponseStatus } from "@/lib/types";

const STATUS_IDS = STATUSES.map((status) => status.id);

export type ResponseDoc = {
  form: Types.ObjectId;
  answers: Answers;
  status: ResponseStatus;
  createdAt: Date;
};

const responseSchema = new Schema<ResponseDoc>(
  {
    form: { type: Schema.Types.ObjectId, ref: "Form", required: true },
    answers: { type: Schema.Types.Mixed, required: true },
    status: { type: String, enum: STATUS_IDS, default: "new" },
    createdAt: { type: Date, default: Date.now },
  },
  { minimize: false }
);

responseSchema.index({ form: 1, createdAt: -1 });

export const FormResponse =
  (models.Response as Model<ResponseDoc>) ||
  model<ResponseDoc>("Response", responseSchema);
