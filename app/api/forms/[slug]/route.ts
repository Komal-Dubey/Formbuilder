import { apiRoute, readBody } from "@/lib/api-route";
import { cleanContent } from "@/lib/content";
import { requireMyForm } from "@/lib/forms";
import { FormResponse } from "@/models/Response";

type Params = { slug: string };

export const PATCH = apiRoute("api", async (request, { slug }: Params) => {
  const form = await requireMyForm(slug);

  const changes = await readBody(request);
  form.draft = cleanContent({ ...form.draft, ...changes });
  await form.save();

  return Response.json({ message: "Saved" });
});

export const DELETE = apiRoute("api", async (_request, { slug }: Params) => {
  const form = await requireMyForm(slug);

  await FormResponse.deleteMany({ form: form._id });
  await form.deleteOne();

  return Response.json({ message: "Deleted" });
});
