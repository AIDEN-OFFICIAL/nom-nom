// src/auth.ts
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import authConfig from "./auth.config";
export const { handlers, auth, signIn, signOut } = NextAuth({
    ...authConfig,
  providers: [
    ...authConfig.providers,
    Credentials({
      // Credentials config (we will implement authorization logic later once DB is chosen)
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Placeholder for authentication logic
        return null; 
      }
    })
  ],
  pages: {
    signIn: "/signin", // Redirects to our custom signin page
  }
})