import { apiRoute, readBody } from "@/lib/api-route";
import { cleanContent } from "@/lib/content";
import { BadRequestError } from "@/lib/errors";
import { createLink, getState, requireMyForm, toFormDetails } from "@/lib/forms";

type Params = { slug: string };

export const POST = apiRoute("api", async (request, { slug }: Params) => {
  const form = await requireMyForm(slug);

  const draft = cleanContent(form.draft);
  if (draft.fields.length === 0) {
    throw new BadRequestError("Add at least one field before publishing");
  }

  const ids = draft.fields.map((field) => field.id);
  form.removedFields = [
    ...form.removedFields,
    ...(form.published?.fields ?? []),
  ].filter((field) => !ids.includes(field.id));
  form.published = draft;

  const { duration, newLink } = await readBody(request);
  if (newLink || getState(form) !== "live") form.set(createLink(duration));

  await form.save();
  return Response.json(toFormDetails(form));
});

export const DELETE = apiRoute("api", async (_request, { slug }: Params) => {
  const form = await requireMyForm(slug);

  form.set({ token: null, expiresAt: null });
  await form.save();
  return Response.json(toFormDetails(form));
});
