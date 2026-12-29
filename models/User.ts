import { type Model, Schema, model, models } from "mongoose";

export type UserDoc = {
  name: string;
  email: string;
  password: string;
  isAdmin: boolean;
  createdAt: Date;
};

const userSchema = new Schema<UserDoc>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    isAdmin: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const User =
  (models.User as Model<UserDoc>) || model<UserDoc>("User", userSchema);
