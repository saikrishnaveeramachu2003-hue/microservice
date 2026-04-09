"use client";

import Link from "next/link";
import { navItems } from "./NavItems";
import { useState } from "react";
import Img from "next/image";
import "./Navbar.css";

export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark main-navbar"
    
    >
          {/* 🔹 Logo */}
          <div className="col-12 col-md-3 text-center text-md-start ps-md-4 mb-2 mb-md-0">
            <Link href="/">
              <Img
                src="/logs/logo1.webp"
                alt="Logo"
                width={140}
                height={40}
                priority
                style={{ objectFit: "contain" }}
              />
            </Link>
          </div>
      <div className="container">

        {/* 🔥 Logo ALWAYS visible */}
        <Link
          href="/"
          className="navbar-brand fw-bold text-white d-lg-none"
        >
          AGS
        </Link>

        {/* 🔥 Toggle (mobile only automatically) */}
        <button
          className="navbar-toggler ms-auto"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* 🔥 Collapse */}
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>

          {/* ALIGN RIGHT */}
          <ul className="navbar-nav me-5   gap-lg-2">

            {navItems.map((item) => {

              if (item.component) {
                const Component = item.component;

                return (
                  <li key={item.id} className="nav-item dropdown">
                    <button
                      className="nav-link dropdown-toggle text-white fw-semibold"
                      data-bs-toggle="dropdown"
                    >
                      {item.title}
                    </button>

                    <ul className="dropdown-menu">
                      <Component closeMenu={() => setIsOpen(false)} />
                    </ul>
                  </li>
                );
              }

              return (
                <li key={item.id} className="nav-item">
                  <Link
                    href={item.path}
                    className="nav-link text-white fw-semibold"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}

          </ul>
        </div>

      </div>
    </nav>
  );
}