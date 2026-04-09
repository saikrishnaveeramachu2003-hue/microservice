"use client";

import React, { useState } from "react";
import { Container, Button } from "react-bootstrap";

import OurReviews from "./OurReviews";
import OurSuccessStories from "./ourSuccessStories";
import OurInfra from "./OurInfra";
import PlacementDrives from "./PlacementDrives";
import Enquiry from "../Samall/Enquiry";
import Rating from "../Implementation/Rating";

function Gallerymain() {
  const [activeSection, setActiveSection] = useState("reviews");

  // 🔥 COMMON STYLE FUNCTION
  const getButtonStyle = (section) => ({
    backgroundColor:
      activeSection === section ? "#fd901d" : "transparent",
    border: "1px solid #fd901d",
    color: activeSection === section ? "#fff" : "#fd901d",
    fontWeight: "500",
    padding: "8px 16px",
    borderRadius: "6px",
    transition: "0.3s",
  });

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="text-center"
        style={{
          background: "linear-gradient(135deg, #1e293b, #020617)",
          padding: "50px 15px",
        }}
      >
        <h1
          style={{
            color: "#fff",
            fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
          }}
        >
          Best Software Training Institute in Hyderabad
        </h1>

        <p className="text-white mt-2">
          Industry-oriented training by experienced professionals with
          internship opportunities and placement assistance.
        </p>
      </section>

      <Rating />

      <div
        style={{
          background: "rgb(244,247,250)",
          paddingTop: "30px",
          paddingBottom: "10px",
          marginTop: "10px",
        }}
      >
        {/* SECTION BUTTONS */}
        <Container className="text-center my-4">
          <div className="d-flex flex-wrap justify-content-center gap-2">

            <Button
              style={getButtonStyle("reviews")}
              onClick={() => setActiveSection("reviews")}
            >
              Reviews
            </Button>

            <Button
              style={getButtonStyle("success")}
              onClick={() => setActiveSection("success")}
            >
              Success Stories
            </Button>

            <Button
              style={getButtonStyle("infra")}
              onClick={() => setActiveSection("infra")}
            >
              Our Infra
            </Button>

            <Button
              style={getButtonStyle("placements")}
              onClick={() => setActiveSection("placements")}
            >
              Placement Drives
            </Button>

          </div>
        </Container>

        {/* DYNAMIC CONTENT */}
        <Container className="mb-5">
          {activeSection === "reviews" && <OurReviews />}
          {activeSection === "success" && <OurSuccessStories />}
          {activeSection === "infra" && <OurInfra />}
          {activeSection === "placements" && <PlacementDrives />}
        </Container>
      </div>

      <Enquiry />
    </>
  );
}

export default Gallerymain;