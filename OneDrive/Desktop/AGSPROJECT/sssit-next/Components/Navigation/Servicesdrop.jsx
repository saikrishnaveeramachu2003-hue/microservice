"use client";
import React, { useState, useEffect } from "react";

import "./dropdown.css";
import axios from "axios";
import Link from "next/link"; 
import API from "../../Apis";
function Servicesdrop({closeMenu}) {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/New`)
      .then((res) => setMenuItems(res.data))
      .catch((error) => alert(error));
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

export default Servicesdrop;
