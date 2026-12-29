import { getState } from "@/lib/forms";
import { Form } from "@/models/Form";
import { FormResponse } from "@/models/Response";
import { User } from "@/models/User";

export async function getAdminStats() {
  const [users, forms, counts] = await Promise.all([
    User.find().sort({ createdAt: -1 }),
    Form.find().select("owner slug token expiresAt"),
    FormResponse.aggregate<{ _id: string; total: number }>([
      { $group: { _id: "$form", total: { $sum: 1 } } },
    ]),
  ]);

  const totals = new Map(counts.map((item) => [String(item._id), item.total]));
  const perUser = new Map<string, { forms: number; responses: number }>();
  for (const form of forms) {
    const owner = String(form.owner);
    const count = perUser.get(owner) ?? { forms: 0, responses: 0 };
    perUser.set(owner, {
      forms: count.forms + 1,
      responses: count.responses + (totals.get(form.id) ?? 0),
    });
  }

  return {
    forms: forms.length,
    liveForms: forms.filter((form) => getState(form) === "live").length,
    responses: counts.reduce((sum, item) => sum + item.total, 0),
    users: users.map((user) => ({
      id: user.id as string,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      joinedAt: user.createdAt.toISOString(),
      forms: perUser.get(user.id)?.forms ?? 0,
      responses: perUser.get(user.id)?.responses ?? 0,
    })),
  };
}

export type AdminUser = Awaited<ReturnType<typeof getAdminStats>>["users"][number];
