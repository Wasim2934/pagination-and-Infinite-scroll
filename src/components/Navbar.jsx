import React from "react";

const Navbar = ({ setIsTanstackActive }) => {
  return (
    <div className="flex justify-center gap-20 bg-blue-600 text-white h-15 items-center">
      <p
        className="font-bold text-[18px] cursor-pointer hover:bg-blue-900 px-5 py-2 rounded transition"
        onClick={() => setIsTanstackActive(true)}
      >
        Pagination
      </p>
      <p
        className="font-bold text-[18px] cursor-pointer hover:bg-blue-900 px-5 py-2 rounded transition"
        onClick={() => setIsTanstackActive(false)}
      >
        Infinite scroll
      </p>
    </div>
  );
};

export default Navbar;
