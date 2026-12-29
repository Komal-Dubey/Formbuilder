import { formatAnswer } from "@/lib/answers";
import { getTitle } from "@/lib/content";
import { Form } from "@/models/Form";
import { FormResponse } from "@/models/Response";

const MAX_ITEMS = 100;

export async function getInbox(userId: string) {
  const forms = await Form.find({ owner: userId }).select("slug draft.title");
  const byId = new Map(forms.map((form) => [form.id as string, form]));

  const responses = await FormResponse.find({
    form: { $in: forms.map((form) => form._id) },
  })
    .sort({ createdAt: -1 })
    .limit(MAX_ITEMS)
    .lean();

  return responses.map((response) => {
    const form = byId.get(String(response.form))!;
    const [name, ...rest] = Object.values(response.answers).map(formatAnswer);
    return {
      id: String(response._id),
      slug: form.slug,
      formTitle: getTitle(form.draft),
      name: name ?? "Empty response",
      preview: rest.slice(0, 3).join(", "),
      status: response.status ?? "new",
      submittedAt: response.createdAt.toISOString(),
    };
  });
}

export type InboxItem = Awaited<ReturnType<typeof getInbox>>[number];
