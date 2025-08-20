import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logo__icon from "../../assets/icons/LOGOTYPE – BILETICK.svg"; 
import { IoHomeOutline, IoSearchSharp } from "react-icons/io5";
import { MdOutlineMovie, MdOutlineLightMode } from "react-icons/md";
import { FaRegMoon, FaRegBookmark } from "react-icons/fa";

export default function Header() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState<boolean>(true);
  const [show, setShow] = useState<boolean>(false);

  return (
    <header className="max-w-full h-20 bg-black">
      <div className="container mx-auto">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="py-[22px]">
            <NavLink to={"/"}>
              <img
                className="w-full h-full"
                src={logo__icon}
                alt="logo icon"
              />
            </NavLink>
          </div>

          {/* Nav Links */}
          <ul className="lg:flex gap-10 py-4 ml-28 font-medium font-[Inter] text-[#A1A1A1] hidden">
            <li>
              <NavLink
                to={"/"}
                className={`flex flex-col items-center gap-1.5 ${
                  pathname === "/" ? "text-red-700" : ""
                }`}
              >
                <IoHomeOutline className="text-2xl" />
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/movies"}
                className={`flex flex-col items-center gap-1.5 ${
                  pathname === "/movies" ? "text-red-700" : ""
                }`}
              >
                <MdOutlineMovie className="text-2xl" />
                Movies
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/saved"}
                className={`flex flex-col items-center gap-1.5 ${
                  pathname === "/saved" ? "text-red-700" : ""
                }`}
              >
                <FaRegBookmark className="text-2xl" />
                Saved
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/search"}
                className={`flex flex-col items-center gap-1.5 ${
                  pathname === "/search" ? "text-red-700" : ""
                }`}
              >
                <IoSearchSharp className="text-2xl" />
                Search
              </NavLink>
            </li>
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-5">
            {/* Theme Switcher */}
            <div className="text-[#A1A1A1] hidden lg:block transition">
              {theme ? (
                <MdOutlineLightMode
                  onClick={() => setTheme((prev) => !prev)}
                  className="text-3xl cursor-pointer"
                />
              ) : (
                <FaRegMoon
                  className="text-3xl cursor-pointer"
                  onClick={() => setTheme((prev) => !prev)}
                />
              )}
            </div>

            {/* Mobile Burger Menu */}
            <div
              onClick={() => setShow((s) => !s)}
              className={`flex flex-col gap-1.5 lg:hidden cursor-pointer p-2 transition ${
                show ? "bg-red-900 rounded" : ""
              }`}
            >
              <div className="w-9 h-1.5 bg-primary rounded"></div>
              <div className="w-9 h-1.5 bg-primary rounded"></div>
              <div className="w-9 h-1.5 bg-primary rounded"></div>
            </div>

            {/* Signup Button */}
            <NavLink to="#">
              <button className="w-[180px] h-[56px] bg-primary rounded-[12px] hidden lg:flex justify-center items-center cursor-pointer text-white">
                SignUp
              </button>
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
}
