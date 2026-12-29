import { apiRoute, readBody } from "@/lib/api-route";
import { BadRequestError, ConflictError } from "@/lib/errors";
import { requireMyForm, toFormDetails } from "@/lib/forms";
import { toSlug } from "@/lib/slug";
import { Form } from "@/models/Form";

type Params = { slug: string };

export const PUT = apiRoute("api", async (request, { slug }: Params) => {
  const form = await requireMyForm(slug);

  const { name } = await readBody(request);
  const newSlug = toSlug(String(name));
  if (!newSlug) throw new BadRequestError("Use at least one English letter or number");
  if (newSlug !== form.slug && (await Form.exists({ slug: newSlug }))) {
    throw new ConflictError("This link name is already taken");
  }

  form.slug = newSlug;
  await form.save();
  return Response.json(toFormDetails(form));
});
