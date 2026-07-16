"use client";
import { signOut } from "next-auth/react";
import { Button } from "./button";
export const SignoutButton = () => {
  return (
    <li className="p-3 m-3">
      <Button onClick={() => signOut()} className="bg-theme hover:bg-theme-hover">
        SignOut
      </Button>
    </li>
  );
};
