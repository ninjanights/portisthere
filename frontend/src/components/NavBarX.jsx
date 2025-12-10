import { useState } from "react";
import { Link, useNavigate, NavLink } from "react-router-dom";

import { useTheme } from "../contexts/ThemeContext";

function NavBar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="mx-2 my-2 flex items-center justify-between gap-2 rounded bg-neutral-500 px-6 py-6 text-sm font-bold text-neutral-900 md:w-2xl lg:w-4xl dark:bg-neutral-800 dark:text-neutral-400">
      <ul className="flex">
        <li className="flex">
          <NavLink
            className={({ isActive }) => (isActive ? "text-red-900" : "")}
            to="/home"
          >
            PORT is here.
          </NavLink>
        </li>
      </ul>
      <ul className="flex gap-2">
        <li>
          <NavLink
            className={({ isActive }) => (isActive ? "text-red-900" : "")}
            to="/home"
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => (isActive ? "text-red-900" : "")}
            to="/profile"
          >
            Profile
          </NavLink>
        </li>
      </ul>
      <ul className="flex gap-2">
        <li onClick={() => toggleTheme()}>
          {theme === "dark" ? "Light" : "Dark"}
        </li>
        <li>
          <NavLink
            className={({ isActive }) => (isActive ? "text-red-900" : "")}
            to="/login"
          >
            Log in
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => (isActive ? "text-red-900" : "")}
            to="/signup"
          >
            Sign up
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default NavBar;
