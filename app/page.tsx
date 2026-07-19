// src/app/page.tsx
import { auth } from "@/auth"; // This server import is correct here!
import { SignoutButton } from "@/components/ui/signOutButton";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Categories from "./components/Home/Categories";
import Filter from "./components/Home/Filter";
import { getFoodCategories } from "./services/category.service";
import HomeContents from "./components/Home/HomeContents";
export default async function HomePage() {
  const session = await auth();
  const categories =  await getFoodCategories()
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <Header />
      <main className="mx-13 mt-27">
        <HomeContents cat={ categories} />
        <h1 className=" text-2xl font-bold">Nom Nom Home 🍔</h1>
        {session ? (
          <div className="">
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
