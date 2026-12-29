import { getErrors, getVisibleFields, pickAnswers } from "@/lib/answers";
import { apiRoute, readBody } from "@/lib/api-route";
import { cleanContent } from "@/lib/content";
import { BadRequestError, ConflictError, GoneError, NotFoundError } from "@/lib/errors";
import { getLabel } from "@/lib/fields";
import { getSharedForm, getState } from "@/lib/forms";
import { hasAnswered, isFull } from "@/lib/limits";
import { FormResponse } from "@/models/Response";

type Params = { slug: string };

export const POST = apiRoute("submit", async (request, { slug }: Params) => {
  const { token, answers } = await readBody(request);

  const form = await getSharedForm(slug, token);
  if (!form?.published) throw new NotFoundError("This link is not valid");

  const content = cleanContent(form.published);
  if (getState(form) !== "live" || (await isFull(form, content))) {
    throw new GoneError("This form has closed");
  }
  if (typeof answers !== "object" || !answers) throw new BadRequestError("No answers sent");

  const visible = getVisibleFields(content.fields, answers);
  const errors = getErrors(visible, answers);
  const wrong = visible.find((field) => errors[field.id]);
  if (wrong) throw new BadRequestError(`${getLabel(wrong)}: ${errors[wrong.id]}`);

  const picked = pickAnswers(visible, answers);
  if (await hasAnswered(form, content, picked)) {
    throw new ConflictError("This email has already been used to answer");
  }

  await FormResponse.create({ form: form._id, answers: picked });
  return Response.json({ message: "Response saved" }, { status: 201 });
});
