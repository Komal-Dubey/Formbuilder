import { apiRoute, readBody } from "@/lib/api-route";
import { connectDB } from "@/lib/db";
import { BadRequestError } from "@/lib/errors";
import { Form } from "@/models/Form";

type Params = { slug: string };

export const POST = apiRoute("api", async (request, { slug }: Params) => {
  const { token, event } = await readBody(request);
  if (typeof token !== "string" || !["views", "starts"].includes(event)) {
    throw new BadRequestError();
  }

  await connectDB();
  await Form.updateOne(
    { slug, token, expiresAt: { $gt: new Date() } },
    { $inc: { [event]: 1 } },
    { timestamps: false }
  );

  return Response.json({ message: "Counted" });
});
