import bcrypt from "bcryptjs";
import { apiRoute, readBody } from "@/lib/api-route";
import { createSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { BadRequestError, UnauthorizedError } from "@/lib/errors";
import { checkLogin } from "@/lib/validate";
import { User } from "@/models/User";

export const POST = apiRoute("auth", async (request) => {
  const { email, password } = await readBody(request);

  const error = checkLogin(email, password);
  if (error) throw new BadRequestError(error);

  await connectDB();

  const cleanEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: cleanEmail }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new UnauthorizedError("Email or password is wrong");
  }

  await createSession(user.id);
  return Response.json({ message: "Logged in" });
});
