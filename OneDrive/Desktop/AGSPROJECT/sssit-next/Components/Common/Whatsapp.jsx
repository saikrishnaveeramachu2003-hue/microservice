"use client";

import { useState } from "react";
import Image from "next/image";
import CommonEnrollModel from "./CommonEnrollModel";
import "./FloatingIcons.css";

export default function WhatsApp() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <div className="floating-icons">
        {/* 🔵 Support Modal */}
        <div
          className="icon"
          onClick={() => setOpenModal(true)}
          role="button"
        >
          <Image
            src="https://cdn.nareshit.com/images/support2.svg"
            alt="Support"
            width={40}
            height={40}
          />
        </div>

        {/* 🟢 WhatsApp */}
        <a
          href="https://wa.me/917032703254"
          target="_blank"
          rel="noopener noreferrer"
          className="icon"
        >
          <Image
            src="https://cdn.nareshit.com/images/whatsapp.svg"
            alt="WhatsApp"
            width={40}
            height={40}
          />
        </a>
      </div>

      {/* Support Modal */}
      <CommonEnrollModel
        show={openModal}
        onClose={() => setOpenModal(false)}
        courseName="Support Enquiry"
      />
    </>
  );
}