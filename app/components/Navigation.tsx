"use client"
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useAuthModal } from "@/contexts/AuthModalContext";

const NavBar = () => {
  const router = useRouter()
  const { openLogin } = useAuthModal();
  return (
    <div className="NavItems  flex ">
      <ul className="list  flex text-xl mt-1 mr-2">
        <li className="p-3 m-3">Home</li>
        <li className="p-3 m-3">About</li>
        <li className="p-3 m-3">
          <Button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-lg"
            onClick={openLogin}
          >
            Login
          </Button>
        </li>
        <li className="p-3 m-3">🛒</li>
      </ul>
    </div>
  );
};

export default NavBar;
