import React from "react";

function Navbar() {
  return (
    <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-4  ">
      <img src="/public/images/Frame 2 1.png" alt="logo" />

      <ul className="flex gap-6 poppins-semibold">
        <li className="cursor-pointer">HOME</li>
        <li className="cursor-pointer">ABOUT</li>
        <li className="cursor-pointer">CONTACT</li>
      </ul>
    </div>
  );
}

export default Navbar;
