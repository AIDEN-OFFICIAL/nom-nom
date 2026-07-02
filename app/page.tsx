// src/app/page.tsx
import { auth, signOut } from "@/auth" // This server import is correct here!
import { SignoutButton } from "@/components/ui/signOutButton"

export default async function HomePage() {
  const session = await auth()

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Nom Nom Home 🍔</h1>
      {session ? (
        <div className="mt-4">
          <p>Welcome, {session.user?.name}!</p>
          <p>Email: {session.user?.email}</p>
          <SignoutButton/>
        </div>
      ) : (
        <p className="mt-4 text-zinc-500">Not logged in.</p>
      )}

    </div>
  )
}