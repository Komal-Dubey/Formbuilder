import { apiRoute } from "@/lib/api-route";
import { cleanContent, getTitle } from "@/lib/content";
import { createSlug, requireMyForm } from "@/lib/forms";
import { Form } from "@/models/Form";

type Params = { slug: string };

export const POST = apiRoute("api", async (_request, { slug }: Params) => {
  const form = await requireMyForm(slug);

  const title = `${getTitle(form.draft)} copy`;
  const copy = await Form.create({
    owner: form.owner,
    draft: cleanContent({ ...form.draft, title }),
    slug: await createSlug(title),
    duration: form.duration,
  });

  return Response.json({ slug: copy.slug }, { status: 201 });
});
