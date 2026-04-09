"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import "./dropdown.css";
import axios from "axios";
import API from "../../Apis";
function Allcoursesdropdowm({closeMenu}) {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/AllCourses`)
      .then((res) => setMenuItems(res.data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <ul className="services-submenu">
      {menuItems.map((item) => (
        <li key={item.id}>
          <Link href={item.path} className="nav1-item" onClick={closeMenu} >
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default Allcoursesdropdowm;