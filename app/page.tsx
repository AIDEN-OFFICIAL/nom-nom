// src/app/page.tsx
import { auth } from "@/auth"; // This server import is correct here!
import { SignoutButton } from "@/components/ui/signOutButton";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default async function HomePage() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <Header />

      <main className="mx-auto max-w-6xl px-8 pt-28 pb-16">
        <h1 className=" text-2xl font-bold">Nom Nom Home 🍔</h1>
        {session ? (
          <div className="mt-4  top-10">
            <p>Welcome, {session.user?.name}!</p>
            <p>Email: {session.user?.email}</p>
            <SignoutButton />
          </div>
        ) : (
          <p className="mt-4 text-zinc-500">Not logged in.</p>
        )}
      </main>
      <Footer/>
    </div>
  );
}
