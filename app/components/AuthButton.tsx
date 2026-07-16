"use client";

import { Button } from "@/components/ui/button";
import { useAuthModal } from "@/contexts/AuthModalContext";
import { SignoutButton } from "@/components/ui/signOutButton";
import { Session } from "next-auth";
interface Props {
  session: Session | null;
}

export default function AuthButton({ session }: Props) {
  const { openLogin } = useAuthModal();

  if (session) {
    return <SignoutButton />;
  }

  return (
    <li className="p-3 m-3">
      <Button
        type="submit"
        className="w-full bg-theme hover:bg-theme-hover text-white font-bold text-lg"
        onClick={openLogin}
      >
        Login
      </Button>
    </li>
  );
}

