"use client";

import React from "react";
import Training from "./Training";
import Our from "./Out";
import Enquiry from "../Samall/Enquiry";
import Rating from "../Implementation/Rating";

export default function WorkShop() {
  return (
    <>
      {/* ===== HEADER SECTION ===== */}
      <section className="mb-5">
        <div
          className="text-center"
          style={{  background:"linear-gradient(135deg, #1e293b, #020617)", padding: "50px" }}
        >
          <h1 style={{ color: "#dfded4" }}>
           Top-Rated IT Training Center in Hyderabad
          </h1>
          <p className="text-white">
            Career-Focused IT Training with Expert Mentorship and Internship Opportunities

          </p>
        </div>
         <Rating/>
      </section>

      {/* ===== WORKSHOP DESCRIPTION ===== */}
      <section className="mb-4 mt-5 bg-light py-4">
        <div className="container">
          <h5 className="text-center fw-semibold" style={{ color: "#fd910d", fontSize:"26px", fontSize:"26px" }}>
             Linking Skilled Mentors with Career-Focused Learners

          </h5>

          <p className="mt-3">
             We conduct specialized workshops for universities and corporate teams, focusing on emerging technologies and equipping participants with both theoretical insights and hands-on expertise. Our workshops are tailored to bridge academic learning and industry application, ensuring participants gain a solid foundation along with practical exposure to modern tools and frameworks. Designed for institutions and enterprises, our sessions deliver in-depth knowledge and real-world application of cutting-edge technologies.

          </p>
        </div>
      </section>

      {/* ===== TRAINING SECTION ===== */}
      <section>
        <Training />
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section>
        <Our />
      </section>

      {/* ===== ENQUIRY SECTION ===== */}
      <section>
        <Enquiry />
      </section>
    </>
  );
}