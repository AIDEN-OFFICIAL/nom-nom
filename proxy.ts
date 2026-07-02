import NextAuth from "next-auth"
import authConfig from "./auth.config"
import { NextRequest } from "next/server"

const { auth } = NextAuth(authConfig)

// Explicitly wrap the auth handler to satisfy Next.js static analysis
export default function proxy(request: NextRequest) {
  return auth(request)
}

export const config = {
  // Protect all routes except public pages, API routes, and static files
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}