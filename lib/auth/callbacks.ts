import type { Session, User } from "next-auth";
import type { JWT } from "next-auth/jwt";
import type { AdapterUser } from "@auth/core/adapters";

export async function jwtCallback({
  token,
  user,
}: {
  token: JWT;
  user?: User | AdapterUser;
}) {
  if (user?.id) {
    token.id = user.id;
  }

  return token;
}

export async function sessionCallback({
  session,
  token,
}: {
  session: Session;
  token: JWT;
}) {
  if (session.user && token.id) {
    session.user.id = token.id as string;
  }

  return session;
}