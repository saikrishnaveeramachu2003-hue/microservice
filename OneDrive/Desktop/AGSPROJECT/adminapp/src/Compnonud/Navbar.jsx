import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  FaHome,
  FaChalkboardTeacher,
  FaImages,
  FaUpload,
  FaUserGraduate,
  FaEnvelope,
  FaGoogleDrive,
  FaLaptop,
  FaBars
} from "react-icons/fa";

function Navbar() {
  const [open, setOpen] = useState(true);
  const location = useLocation();

  const menu = [
    { to: "/Home", label: "Home", icon: <FaHome /> },
    { to: "/faculty", label: "Faculty", icon: <FaChalkboardTeacher /> },
    { to: "/addimage", label: "SlideShow", icon: <FaImages /> },
    { to: "/upload", label: "Popup Image", icon: <FaUpload /> },
    { to: "/placement", label: "Placement", icon: <FaUserGraduate /> },
    { to: "/email", label: "Email", icon: <FaEnvelope /> },
    { to: "/drive", label: "Drive", icon: <FaGoogleDrive /> },
    { to: "/off&online", label: "Off & Online", icon: <FaLaptop /> },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="fixed top-5 left-5 z-50 md:hidden 
        bg-gradient-to-r from-cyan-500 to-blue-600 
        text-white p-3 rounded-full shadow-xl hover:scale-110 transition"
        onClick={() => setOpen(!open)}
      >
        <FaBars />
      </button>

      {/* Sidebar */}
      <nav
        className={`fixed left-0 top-[150px] h-screen 
        ${open ? "w-64" : "w-20"} 
        bg-white/10 backdrop-blur-xl border-r border-white/20
        text-primary p-4 flex flex-col space-y-2 z-40 shadow-2xl
        transition-all duration-300`}
      >
        {menu.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `relative flex items-center gap-4 text-lg font-bold py-3 px-5 rounded-lg 
               transition-all duration-300 group w-full
               ${
                 isActive
                   ? "bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white shadow-xl"
                   : item.label === "Home"
                     ? "text-amber-400 hover:text-primary hover:bg-white/20"
                     : "text-sky-300 hover:text-primary hover:bg-white/20"
               }`
            }
          >
            {/* Active Left Bar */}
            <span
              className={`absolute left-0 top-0 h-full w-1 rounded-r-lg 
              ${
                location.pathname === item.to
                  ? "bg-cyan-400"
                  : "bg-transparent"
              }`}
            ></span>

            {/* Icon */}
            <span className="text-xl group-hover:scale-110 group-hover:text-white transition">
              {item.icon}
            </span>

            {/* Label */}
            <span className={`${open ? "block" : "hidden"}`}>
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Navbar;