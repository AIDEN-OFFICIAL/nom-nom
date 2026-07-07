import React from "react";

 const NavBar = () => {
  return (
    <div className="NavItems  flex ">
      <ul className="list  flex text-xl mt-1 mr-2">
        <li className="p-3 m-3">Home</li>
        <li className="p-3 m-3">About</li>
        <li className="p-3 m-3">LogIn</li>
        <li className="p-3 m-3">🛒</li>
      </ul>
    </div>
  );
};

export default NavBar