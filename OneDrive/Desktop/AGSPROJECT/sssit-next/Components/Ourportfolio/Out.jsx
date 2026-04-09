"use client";

import React from "react";

const features = [
  {
    title: "Advanced Learning Modules",
    icon: "🚀",
    description:
      "Our programs are designed around modern industry tools and technologies. Students gain exposure to practical concepts and innovative solutions that help them stay ahead in the fast-evolving technology landscape."
  },
  {
    title: "Recognized Certifications",
    icon: "🏅",
    description:
      "Validate your knowledge with structured assessments and certification programs. Our certification pathway helps learners demonstrate their technical expertise and improve their credibility in the job market."
  },
  {
    title: "Hands-On Project Training",
    icon: "🧩",
    description:
      "Learn by building real-world projects under the guidance of experienced professionals. Our training approach focuses on practical implementation to strengthen technical confidence and industry readiness."
  },
  {
    title: "Smart Learning Environment",
    icon: "💻",
    description:
      "Experience an interactive learning ecosystem with expert mentorship, practical exercises, and structured guidance. Our platform combines theory, real-time practice, and mentorship for effective skill development."
  }
];

export default function Our() {
  return (
    <section
      style={{
        textAlign:"justify",
        padding: "60px 20px",
        backgroundColor: "#f8fafc",
        fontFamily: "Google Sans Flex, sans-serif"
      }}
    >
      <div className="container">
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "600",
            color: "#fd910d",
            marginBottom: "40px",
            textAlign: "center"
          }}
        >
         Our Educational Strengths
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px"
          }}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "10px",
                padding: "24px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                transition: "all 0.3s ease"
              }}
              className="feature-card"
            >
              <div style={{ fontSize: "42px", marginBottom: "16px" }}>
                {feature.icon}
              </div>

              <div
                style={{
                  fontSize: "18px",
                  fontWeight: "600",
                  color: "#8a5f1e",
                  marginBottom: "12px"
                }}
              >
                {feature.title}
              </div>

              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "1.6",
                  color: "#475569"
                }}
              >
                {feature.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hover Effect */}
      <style jsx>{`
        .feature-card:hover {
          transform: translateY(-6px);
        }
      `}</style>
    </section>
  );
}