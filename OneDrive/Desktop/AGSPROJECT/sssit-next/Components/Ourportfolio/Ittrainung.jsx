"use client";

import React from "react";
import Training from "./Training";
import Our from "./Out";
import Enquiry from "../Samall/Enquiry";
import Rating from "../Implementation/Rating";

export default function ItTraining() {
  return (
    <>
      {/* ===== HEADER SECTION ===== */}
      <section className="mb-1">
        <div
          className="text-center"
          style={{  background: "linear-gradient(135deg, #1e293b, #020617)",
  padding: "50px" }}
        >
          <h1 style={{ color: "#eae9e4" }}>
             Hyderabad’s Leading IT Training Institute

          </h1>
          <p className="text-white">
            Career-Focused IT Training with Expert Mentorship and Internship Opportunities

          </p>
        </div>
      </section>
      <Rating/>

      {/* ===== JOB ORIENTED TRAINING DESCRIPTION ===== */}
      <section className="mb-4 mt-4 bg-light py-4">
        <div className="container">
          <h5 className="fw-semiboldc text-center" style={{ color: "#fd910d", fontSize:"26px" }}>
            Workforce Skill Development Program
          </h5>

          <p className="mt-3" style={{textAlign:"justify"}}>
            We proudly recognize the commitment to fostering a robust learning ecosystem that empowers students to shape their careers. At <strong>AGS  Education Institution</strong>, We proudly present our Industry-Driven Training Initiative designed for job readiness.

          </p>

          <p style={{textAlign:"justify"}}>
            This program is designed to provide high-quality training in
            industry-demanded Technical Skills, Functional Skills, and
            Interview Skills, concluding with real-time project work.
          </p>

          <p>
            The course structure bridges the gap between industry requirements
            and student potential, ensuring learners are job-ready and confident
            to step into the professional world.
          </p>
        </div>
      </section>

      {/* ===== TRAINING SECTION ===== */}
      <section>
        <Training/>
      </section>

      {/* ===== OUR SECTION ===== */}
      <section>
        <Our/>
      </section>

      {/* ===== ENQUIRY SECTION ===== */}
      <section>
        <Enquiry/>
      </section>
    </>
  );
}