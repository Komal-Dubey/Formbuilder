import { randomBytes } from "crypto";
import type { HydratedDocument } from "mongoose";
import { getUser, requireUser } from "@/lib/auth";
import { cleanContent, getTitle } from "@/lib/content";
import { connectDB } from "@/lib/db";
import { getDuration } from "@/lib/durations";
import { NotFoundError } from "@/lib/errors";
import { toSlug } from "@/lib/slug";
import type { FormDetails, FormState, FormSummary } from "@/lib/types";
import { Form, type FormDoc } from "@/models/Form";

type FormRecord = HydratedDocument<FormDoc>;
type LinkInfo = Pick<FormDoc, "slug" | "token" | "expiresAt">;

export async function createSlug(title: string) {
  const slug = toSlug(title) || "form";
  const taken = await Form.distinct("slug", {
    slug: { $regex: `^${slug}(-[0-9]+)?$` },
  });

  let result = slug;
  for (let count = 2; taken.includes(result); count++) {
    result = `${slug}-${count}`;
  }
  return result;
}

export function createLink(durationId: unknown) {
  const duration = getDuration(durationId);
  return {
    token: randomBytes(16).toString("base64url"),
    expiresAt: new Date(Date.now() + duration.ms),
    duration: duration.id,
  };
}

export function getState({ token, expiresAt }: LinkInfo): FormState {
  if (!token || !expiresAt) return "draft";
  return expiresAt.getTime() > Date.now() ? "live" : "expired";
}

export function getPath({ slug, token }: LinkInfo) {
  return token ? `/f/${slug}?token=${token}` : "";
}

export async function getMyForm(slug: string) {
  const user = await getUser();
  return user && Form.findOne({ slug, owner: user.id });
}

export async function requireMyForm(slug: string) {
  await requireUser();
  const form = await getMyForm(slug);
  if (!form) throw new NotFoundError("Form not found");
  return form;
}

export async function getSharedForm(slug: unknown, token: unknown) {
  if (typeof slug !== "string" || typeof token !== "string") return null;
  await connectDB();
  return Form.findOne({ slug, token });
}

export function toFormDetails(form: FormRecord): FormDetails {
  return {
    slug: form.slug,
    draft: cleanContent(form.draft),
    published: form.published && cleanContent(form.published),
    state: getState(form),
    path: getPath(form),
    expiresAt: form.expiresAt?.toISOString() ?? null,
    duration: form.duration,
  };
}

export function toFormSummary(form: FormRecord, responses: number): FormSummary {
  return {
    id: form.id,
    slug: form.slug,
    title: getTitle(form.draft),
    state: getState(form),
    path: getPath(form),
    expiresAt: form.expiresAt?.toISOString() ?? null,
    updatedAt: form.updatedAt.toISOString(),
    responses,
  };
}
