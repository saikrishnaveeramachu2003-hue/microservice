"use client";

import React from "react";
import Link from "next/link";

function Button() {
  return (
    <>
      <Link href="/login" className="btn-link">
        <button className="btn btn-sm btn-info text-white px-2 me-1">
          Login
        </button>
      </Link>
    </>
  );
}

export default Button;