import { type Model, Schema, type Types, model, models } from "mongoose";
import type { Field, FormContent } from "@/lib/types";

export type FormDoc = {
  owner: Types.ObjectId;
  draft: FormContent;
  published: FormContent | null;
  removedFields: Field[];
  slug: string;
  token: string | null;
  expiresAt: Date | null;
  duration: string;
  views: number;
  starts: number;
  createdAt: Date;
  updatedAt: Date;
};

const formSchema = new Schema<FormDoc>(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    draft: { type: Schema.Types.Mixed, required: true },
    published: { type: Schema.Types.Mixed, default: null },
    removedFields: { type: Schema.Types.Mixed, default: () => [] },
    slug: { type: String, required: true, unique: true },
    token: { type: String, default: null },
    expiresAt: { type: Date, default: null },
    duration: { type: String, required: true },
    views: { type: Number, default: 0 },
    starts: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Form =
  (models.Form as Model<FormDoc>) || model<FormDoc>("Form", formSchema);
