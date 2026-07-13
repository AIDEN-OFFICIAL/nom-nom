import { auth } from "@/auth";
import CartButton from "./CartButton";
import AuthButton from "./AuthButton";

const NavBar = async () => {
  const session = await auth();

  return (
    <div className="NavItems  flex ">
      <ul className="list  flex text-xl mt-1 mr-2">
        <li className="p-3 m-3">Home</li>
        <li className="p-3 m-3">About</li>
        <AuthButton session={session} />
        <CartButton/>
      </ul>
    </div>
  );
};

export default NavBar;
