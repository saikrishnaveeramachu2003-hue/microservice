"use client";

import React, { useState } from "react";
import { Carousel, Container, Button } from "react-bootstrap";
import Technical_Questions from "./Technical_Questions";
import HRinterview from "./HRinterview";
import Company from "./company";
import General from "./General";
import Contacthr from "./Contacthr";
import Enquiry from "../Samall/Enquiry";

const COMPANY_SLIDES = [
[
"https://www.sssit.info/images/suja.png",
"https://www.sssit.info/images/maaxtree.png",
"https://www.sssit.info/images/syena.png",
"https://www.sssit.info/images/comapny%20calgudi%20logo.webp",
"https://www.sssit.info/images/company%20acuity-logo.png",
"https://www.sssit.info/images/company%20bhoomi%20agritech.jpg",
"https://www.sssit.info/images/company%20getset.png",
],
[
"https://www.sssit.info/images/company%20gisfy%20download.png",
"https://www.sssit.info/images/company%20Nimap-Infotech-logo.svg",
"https://www.sssit.info/images/company%20winit_software_logo.jpeg",
"https://www.sssit.info/images/company_alacriti.png",
"https://www.sssit.info/images/company_cotiviti.jpeg.jpg",
"https://www.sssit.info/images/company_cyberheights.jpeg.jpg",
"https://www.sssit.info/images/company_teamspr.png",
"https://www.sssit.info/images/company_volk.jpeg.jpg",
],
[
"https://www.sssit.info/images/infocrunch.png",
"https://www.sssit.info/images/4g%20Identity%20sol.png",
"https://www.sssit.info/images/eGlobal%20technology.jpg",
"https://www.sssit.info/images/netscore.png",
"https://www.sssit.info/images/softpal.png",
"https://www.sssit.info/images/sutisoft.png",
],
];

export default function PlacementPreparationPage() {

const [activeSection, setActiveSection] = useState("technical");

return (
<>
{/* HEADER */}
<Container
fluid
className="bg-light py-5 text-center"
style={{ color: "#fd901d" }}
> <h3 className="fw-bold">
Top Job Placement Training Institute in Hyderabad with 100% Placement Assistance </h3>

```
    <p className="lead mb-0">
      Professional Job-Oriented Training in Hyderabad with Internship and Placement Assistance
    </p>
  </Container>

  {/* COMPANY SLIDER */}

  <Container className="my-5">

    <h2 className="text-center mb-4" style={{ color: "#fd901d" }}>
      Our Partnered Companies
    </h2>

    <Carousel controls={false} indicators={false} interval={3000} pause={false}>

      {COMPANY_SLIDES.map((slide, index) => (

        <Carousel.Item key={index}>

          <div className="d-flex flex-wrap justify-content-center align-items-center gap-4">

            {slide.map((src, i) => (

              <img
                key={i}
                src={src}
                alt="Hiring Company"
                className="img-fluid"
                style={{ maxHeight: "70px" }}
                loading="lazy"
              />

            ))}

          </div>

        </Carousel.Item>

      ))}

    </Carousel>

  </Container>

  {/* SECTION BUTTONS */}

  <Container className="text-center mb-4">
  <div className="d-flex flex-wrap justify-content-center gap-2">

    <Button
      variant="light"
      style={{
        background: activeSection === "technical" ? "#fd901d" : "transparent",
        border: "2px solid #fd901d",
        color: activeSection === "technical" ? "#fff" : "#fd901d",
        borderRadius: "25px",
        padding: "8px 18px",
        fontWeight: "600"
      }}
      onClick={() => setActiveSection("technical")}
    >
      Technical
    </Button>

    <Button
      variant="light"
      style={{
        background: activeSection === "HRinterview" ? "#fd901d" : "transparent",
        border: "2px solid #fd901d",
        color: activeSection === "HRinterview" ? "#fff" : "#fd901d",
        borderRadius: "25px",
        padding: "8px 18px",
        fontWeight: "600"
      }}
      onClick={() => setActiveSection("HRinterview")}
    >
      HR Interview
    </Button>

    <Button
      variant="light"
      style={{
        background: activeSection === "company" ? "#fd901d" : "transparent",
        border: "2px solid #fd901d",
        color: activeSection === "company" ? "#fff" : "#fd901d",
        borderRadius: "25px",
        padding: "8px 18px",
        fontWeight: "600"
      }}
      onClick={() => setActiveSection("company")}
    >
      Company Questions
    </Button>

    <Button
      variant="light"
      style={{
        background: activeSection === "general" ? "#fd901d" : "transparent",
        border: "2px solid #fd901d",
        color: activeSection === "general" ? "#fff" : "#fd901d",
        borderRadius: "25px",
        padding: "8px 18px",
        fontWeight: "600"
      }}
      onClick={() => setActiveSection("general")}
    >
      General
    </Button>

    <Button
      variant="light"
      style={{
        background: activeSection === "contacthr" ? "#fd901d" : "transparent",
        border: "2px solid #fd901d",
        color: activeSection === "contacthr" ? "#fff" : "#fd901d",
        borderRadius: "25px",
        padding: "8px 18px",
        fontWeight: "600"
      }}
      onClick={() => setActiveSection("contacthr")}
    >
      Contact HR
    </Button>

  </div>
</Container>

  {/* DYNAMIC CONTENT */}

  <Container className="mb-5">

    {activeSection === "technical" && <Technical_Questions />}
    {activeSection === "HRinterview" && <HRinterview />}
    {activeSection === "company" && <Company />}
    {activeSection === "general" && <General />}
    {activeSection === "contacthr" && <Contacthr />}

  </Container>

  

  <Enquiry />




</>


);
}
