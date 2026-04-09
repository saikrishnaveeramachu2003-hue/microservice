"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function Training() {
  const programs = [
    "UI Full Stack with Angular",
    "Front End Development with React",
    "Software Testing (Manual & Automation)",
    "AWS, Azure & DevOps",
    "DotNET Full Stack",
    "Java Full Stack",
    "Python Full Stack",
    
  ];

  return (
    <section
      style={{
        padding: "60px 0",
        backgroundColor: "#ffffff",
      }}
    >
      <Container>
        {/* ===== Heading ===== */}
        <header style={{ marginBottom: "40px", textAlign: "center" }}>
          <h2
            style={{
              fontWeight: "700",
              color: "#fd910d",
            }}
          >
            Industry-Ready Career Training Programs
          </h2>
        </header>

        <Row className="align-items-center">
          {/* ===== Image Section ===== */}
          <Col
            lg={6}
            md={12}
            className="text-center mb-4 mb-lg-0"
          >
            <img
              src="https://content.jdmagicbox.com/v2/comp/delhi/b6/011pxx11.xx11.130416143826.l5b6/catalogue/dics-pitampura-pitampura-delhi-computer-training-institutes-for-c-programming-7r9hgy69e9.jpg"
              alt=" Industry-Ready Career Training Programs"
              loading="lazy"
              style={{
                maxWidth: "70%",
                height: "auto",
                borderRadius: "8px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
              }}
            />
          </Col>

          {/* ===== Program List ===== */}
          <Col lg={6} md={12}>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
              }}
            >
              {programs.map((item, index) => (
                <li
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    marginBottom: "16px",
                    fontSize: "16px",
                    lineHeight: "1.6",
                  }}
                >
                  <span
                    style={{
                      color: "#fda50d",
                      fontWeight: "bold",
                      marginRight: "10px",
                      fontSize: "18px",
                    }}
                  >
                    ✔
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}