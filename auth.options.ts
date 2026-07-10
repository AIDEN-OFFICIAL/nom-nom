import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import authConfig from "./auth.config";
import { authorizeUser } from "./lib/auth/authorize";
import { NextAuthConfig } from "next-auth";
import { jwtCallback, sessionCallback } from "@/lib/auth/callbacks";

export const authOptions: NextAuthConfig= {
  ...authConfig,

  adapter: PrismaAdapter(prisma),

  session: {
    strategy: "jwt",
  },

    callbacks: {
    ...authConfig.callbacks,

    jwt: jwtCallback,

    session: sessionCallback,
  },

  providers: [
    ...authConfig.providers,

    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },

        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        return authorizeUser(credentials);
      },
    }),
  ],

  pages: {
    signIn: "/signin",
  },
};