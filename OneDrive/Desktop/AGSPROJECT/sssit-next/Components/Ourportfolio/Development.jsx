"use client";

import React, { useState } from "react";
import { Container, Button } from "react-bootstrap";
import Rating from "../Implementation/Rating";
import WedCourses from "./WedCourses";
import WedApplication from "./WedApplication";
import DigitalMarketing from "./DigitalMarketing";
import ContentWritting from "./ContentWritting";
import Enquiry from "../Samall/Enquiry";

export default function Development() {
  const [activeSection, setActiveSection] = useState("courses");

  const orange = "#fd910d";

  return (
    <div>
      {/* HEADER SECTION */}
      <section className="mb-3">
        <div
          className="text-center"
          style={{
            background: "linear-gradient(135deg, #1e293b, #020617)",
            padding: "50px"
          }}
        >
          <h1 style={{ color: "#bebdb8" }}>
            Top-Rated IT Training Center in Hyderabad
          </h1>

          <p className="text-white">
            Career-Focused IT Training with Expert Mentorship and Internship Opportunities
          </p>
        </div>

        <Rating />
      </section>

      {/* BUTTON SECTION */}
      <div
        style={{
          background: "rgb(244,247,250)",
          paddingTop: "30px",
          paddingBottom: "10px",
          marginTop: "10px"
        }}
      >
        <Container className="text-center my-4">
          <div className="d-flex flex-wrap justify-content-center gap-3">

            <Button
              style={{
                backgroundColor: activeSection === "courses" ? orange : "transparent",
                borderColor: orange,
                color: activeSection === "courses" ? "white" : orange
              }}
              onClick={() => setActiveSection("courses")}
            >
              Web Courses
            </Button>

            <Button
              style={{
                backgroundColor: activeSection === "applications" ? orange : "transparent",
                borderColor: orange,
                color: activeSection === "applications" ? "white" : orange
              }}
              onClick={() => setActiveSection("applications")}
            >
              Web Applications Development
            </Button>

            <Button
              style={{
                backgroundColor: activeSection === "marketing" ? orange : "transparent",
                borderColor: orange,
                color: activeSection === "marketing" ? "white" : orange
              }}
              onClick={() => setActiveSection("marketing")}
            >
              Digital Marketing
            </Button>

            <Button
              style={{
                backgroundColor: activeSection === "content" ? orange : "transparent",
                borderColor: orange,
                color: activeSection === "content" ? "white" : orange
              }}
              onClick={() => setActiveSection("content")}
            >
              Content Writing
            </Button>

          </div>
        </Container>

        {/* DYNAMIC CONTENT */}
        <Container className="mb-5">
          {activeSection === "courses" && <WedCourses />}
          {activeSection === "applications" && <WedApplication />}
          {activeSection === "marketing" && <DigitalMarketing />}
          {activeSection === "content" && <ContentWritting />}
        </Container>
      </div>

      {/* ENQUIRY FORM */}
      <Enquiry />
    </div>
  );
}