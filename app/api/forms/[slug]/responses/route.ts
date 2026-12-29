import { isValidObjectId } from "mongoose";
import { apiRoute, readBody } from "@/lib/api-route";
import { BadRequestError } from "@/lib/errors";
import { requireMyForm } from "@/lib/forms";
import { STATUSES } from "@/lib/statuses";
import { FormResponse } from "@/models/Response";

type Params = { slug: string };

export const PATCH = apiRoute("api", async (request, { slug }: Params) => {
  const form = await requireMyForm(slug);

  const { id, status } = await readBody(request);
  if (!isValidObjectId(id) || !STATUSES.some((item) => item.id === status)) {
    throw new BadRequestError();
  }

  await FormResponse.updateOne({ _id: id, form: form._id }, { status });
  return Response.json({ message: "Saved" });
});

export const DELETE = apiRoute("api", async (request, { slug }: Params) => {
  const form = await requireMyForm(slug);

  const { id } = await readBody(request);
  if (!isValidObjectId(id)) throw new BadRequestError();

  await FormResponse.deleteOne({ _id: id, form: form._id });
  return Response.json({ message: "Deleted" });
});
