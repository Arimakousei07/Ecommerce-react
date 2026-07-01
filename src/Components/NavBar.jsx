import React, { useState } from "react";
import { Link, NavLink } from "react-router";

function NavBar() {
  const [IsActive, setIsActive] = useState(false);
  return (
    <div className="sticky top-0 z-1 shadow">
      <div>
        <h1 className="bg-black text-gray-300 text-sm font-medium text-center py-2">
          🚚 Free shipping on orders over{" "}
          <span className="text-red-500">50$</span> 🌟
        </h1>
      </div>
      <nav className="flex justify-between lg:justify-around p-4 bg-white">
        <div className="flex gap-3">
          <button
            onClick={() => {
              setIsActive(true);
            }}
            className="mr-2 md:hidden"
          >
            <i class="fa-solid fa-bars"></i>
          </button>
          <h1 className="flex font-bold text-xl">KH</h1>
        </div>
        <div className="hidden md:flex gap-4">
          <NavLink
            to="/"
            className=" hover:underline hover:text-amber-500 aria-[current=page]:underline decoration-amber-500 "
          >
            Home
          </NavLink>
          <NavLink
            to="/Product"
            className=" hover:underline hover:text-amber-500 aria-[current=page]:underline decoration-amber-500 "
          >
            Product
          </NavLink>
          <NavLink
            to="/Contact"
            className=" hover:underline hover:text-amber-500 aria-[current=page]:underline decoration-amber-500 "
          >
            Contact
          </NavLink>
          <NavLink
            to="/About"
            className=" hover:underline hover:text-amber-500 aria-[current=page]:underline decoration-amber-500 "
          >
            About
          </NavLink>
        </div>
        <div className="flex gap-2">
          <div className=" hover:text-amber-500">
            <i class="fa-regular fa-heart"></i>
          </div>
          <div className="hover:text-amber-500">
            <i class="fa-regular fa-user"></i>
          </div>
          <div className="hover:text-amber-500">
            <i class="fa-regular fa-credit-card"></i>
          </div>
        </div>
        <ul
          className={`${IsActive ? "left-0" : "left-full"} gap-6 bg-black h-dvh w-64 text-white p-5 space-y-4 absolute top-0`}
        >
          <li className="flex justify-end">
            <button
              onClick={() => {
                setIsActive(false);
              }}
              className=" border hover:bg-gray-500 px-2 py-1 border-dashed rounded-full"
            >
              <i class="fa-solid fa-xmark"></i>
            </button>
          </li>
          <li>
            <NavLink
              to="/"
              className="hover:text-amber-700 hover:underline aria-[current=page]:underline decoration-amber-700"
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/product"
              className="hover:text-amber-700 hover:underline aria-[current=page]:underline decoration-amber-700"
            >
              Product
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className="hover:text-amber-700 hover:underline aria-[current=page]:underline decoration-amber-700"
            >
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className="hover:text-amber-700 hover:underline aria-[current=page]:underline decoration-amber-700"
            >
              About
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default NavBar;
