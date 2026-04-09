"use client";

import React from "react";
import Our from "./Out";
import Enquiry from "../Samall/Enquiry";
import Courses from "../Samall/Courses";
import Rating from "../Implementation/Rating";

export default function Internship() {
  return (
    <>
      {/* ===== HEADER SECTION ===== */}
      <section className="mb-5">
        <div
          className="text-center"
            style={{  background:"linear-gradient(135deg, #1e293b, #020617)", padding: "50px" }}
        >
          <h1 style={{ color: "#dfdfdd" }}>
            Top-Rated IT Training Center in Hyderabad

          </h1>
          <p className="text-white">
             Career-Focused IT Training with Expert Mentorship and Internship Opportunities

          </p>
        </div>
         <Rating/>
      </section>
      
      {/* ===== INTERNSHIP DESCRIPTION ===== */}
      <section className="bg-light py-4">
        <div className="container">
          <h5 className="fw-semibold text-center " style={{ color: "#fd910d", fontSize:"26px" }}>
            Practical Industry Internship Programs

          </h5>

          <p className="mt-3" style={{textAlign:"justify"}}>
              By combining structured curriculum with hands-on practice, we enable learners to master modern tools, frameworks, and workflows that are essential in today’s software development landscape. The program is designed to instill confidence, adaptability, and proficiency, equipping candidates to meet the dynamic demands of the IT industry.

          </p>

          <p>
            Our program is carefully structured to transform theoretical learning into applied expertise, ensuring students gain hands-on exposure to industry-standard tools, frameworks, and methodologies.

          </p>
        </div>
      </section>

      {/* ===== COURSES SECTION ===== */}
      <section>
        <Courses />
      </section>

      {/* ===== OUR SECTION ===== */}
      <section>
        <Our />
      </section>

      {/* ===== ENQUIRY FORM ===== */}
      <section>
        <Enquiry />
      </section>
    </>
  );
}