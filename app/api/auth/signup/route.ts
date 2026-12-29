import bcrypt from "bcryptjs";
import { apiRoute, readBody } from "@/lib/api-route";
import { createSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { BadRequestError, ConflictError } from "@/lib/errors";
import { checkSignup } from "@/lib/validate";
import { User } from "@/models/User";

export const POST = apiRoute("auth", async (request) => {
  const { name, email, password } = await readBody(request);

  const error = checkSignup(name, email, password);
  if (error) throw new BadRequestError(error);

  await connectDB();

  const cleanEmail = email.trim().toLowerCase();
  if (await User.exists({ email: cleanEmail })) {
    throw new ConflictError("This email already has an account. Log in instead.");
  }

  const user = await User.create({
    name,
    email: cleanEmail,
    password: await bcrypt.hash(password, 10),
  });

  await createSession(user.id);
  return Response.json({ message: "Account created" }, { status: 201 });
});
