"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";   // ✅ Correct import
import "./dropdown.css";
import axios from "axios";
 // ✅ Correct import
import API from "../../Apis";  // ✅ Correct import
function Register({closeMenu}) {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/Register`)  // ✅ Correct endpoint
      .then((res) => setMenuItems(res.data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <>
      {menuItems.map((item) => (
        <li key={item.id}>
          <Link href={item.path} className="dropdown-item" onClick={closeMenu} >
            {item.title}
          </Link>
        </li>
      ))}
    </>
  );
}

export default Register;