import { apiRoute, readBody } from "@/lib/api-route";
import { requireUser } from "@/lib/auth";
import { cleanContent } from "@/lib/content";
import { getDuration } from "@/lib/durations";
import { BadRequestError } from "@/lib/errors";
import { createSlug } from "@/lib/forms";
import { TEMPLATES } from "@/lib/templates";
import { Form } from "@/models/Form";

export const POST = apiRoute("api", async (request) => {
  const user = await requireUser();

  const { title, duration, templateId } = await readBody(request);
  const template = TEMPLATES.find((item) => item.id === templateId);
  const draft = cleanContent({ ...template, title });
  if (!draft.title.trim()) throw new BadRequestError("Enter a form name");

  const form = await Form.create({
    owner: user.id,
    draft,
    slug: await createSlug(draft.title),
    duration: getDuration(duration).id,
  });

  return Response.json({ slug: form.slug }, { status: 201 });
});
