"use client";

import React, { useState } from "react";

function OurInfra() {
  const [open, setOpen] = useState(true);

  const images = [
 
  ];

  return (
    <div className="container my-4">

     
      <div
        className="d-flex justify-content-between align-items-center px-3 py-2 rounded"
        style={{ background: "#dbeafe", cursor: "pointer" }}
        onClick={() => setOpen(!open)}
      >
        <h6 className="mb-0 fw-semibold"style={{color:"#fd901d"}}>
          Our Infrastructure
        </h6>
        <span style={{ fontSize: "18px" }}>
          {open ? "▲" : "▼"}
        </span>
      </div>

      {/* Accordion Body */}
      {open && (
        <div className="border border-top-0 rounded-bottom p-3">

          <p className="text-muted text-center mb-4">
           AGS IT Computer Education provides a professional learning environment with modern infrastructure, well-equipped labs, and classrooms that support practical, industry-oriented training.
          </p>

          <div className="row g-3">
            {images.map((img, index) => (
              <div key={index} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <img
                  src={img}
                  alt={`Infrastructure ${index + 1}`}
                  className="img-fluid rounded shadow-sm"
                  style={{
                    height: "180px",
                    width: "100%",
                    objectFit: "cover"
                  }}
                />
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}

export default OurInfra;