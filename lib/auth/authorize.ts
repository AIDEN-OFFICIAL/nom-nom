import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

type Credentials = Partial<Record<"email" | "password", unknown>>;
export async function authorizeUser(credentials: Credentials) {
  if (!credentials?.email || !credentials?.password) {
    return null;
  }

  if (
    typeof credentials?.email !== "string" ||
    typeof credentials?.password !== "string"
  ) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: {
      email: credentials.email,
    },
  });

  if (!user || !user.password) {
    return null;
  }

  const isValid = await bcrypt.compare(credentials.password, user.password);

  if (!isValid) {
    return null;
  }

  return user;
}
