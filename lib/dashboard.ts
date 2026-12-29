import { toFormSummary } from "@/lib/forms";
import { Form } from "@/models/Form";
import { FormResponse } from "@/models/Response";

const WEEK = 7 * 24 * 60 * 60 * 1000;

function findForms(userId: string) {
  return Form.find({ owner: userId })
    .select("draft.title slug token expiresAt updatedAt views")
    .sort({ updatedAt: -1 });
}

async function addCounts(forms: Awaited<ReturnType<typeof findForms>>) {
  const counts = await FormResponse.aggregate<{ _id: string; total: number }>([
    { $match: { form: { $in: forms.map((form) => form._id) } } },
    { $group: { _id: "$form", total: { $sum: 1 } } },
  ]);
  const totals = new Map(counts.map((item) => [String(item._id), item.total]));

  return forms.map((form) => toFormSummary(form, totals.get(form.id) ?? 0));
}

export async function getMyForms(userId: string) {
  return addCounts(await findForms(userId));
}

export async function getDashboard(userId: string) {
  const docs = await findForms(userId);
  const form = { $in: docs.map((doc) => doc._id) };
  const now = Date.now();
  const weekAgo = new Date(now - WEEK);
  const twoWeeksAgo = new Date(now - 2 * WEEK);

  const [forms, thisWeek, lastWeek, latest] = await Promise.all([
    addCounts(docs),
    FormResponse.countDocuments({ form, createdAt: { $gte: weekAgo } }),
    FormResponse.countDocuments({
      form,
      createdAt: { $gte: twoWeeksAgo, $lt: weekAgo },
    }),
    FormResponse.find({ form })
      .select("form createdAt")
      .sort({ createdAt: -1 })
      .limit(6),
  ]);

  const byId = new Map(forms.map((item) => [item.id, item]));
  const responses = forms.reduce((sum, item) => sum + item.responses, 0);
  const views = docs.reduce((sum, doc) => sum + doc.views, 0);

  return {
    forms,
    responses,
    completionRate: views ? Math.min(100, Math.round((responses / views) * 100)) : 0,
    thisWeek,
    lastWeek,
    activity: latest.map((item) => ({
      id: item.id as string,
      slug: byId.get(String(item.form))!.slug,
      title: byId.get(String(item.form))!.title,
      createdAt: item.createdAt.toISOString(),
    })),
  };
}

export type Activity = Awaited<ReturnType<typeof getDashboard>>["activity"];
