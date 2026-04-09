"use client";

import React, { useState } from "react";

function PlacementDrives() {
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
          Our Drives
        </h6>
        <span style={{ fontSize: "18px" }}>
          {open ? "▲" : "▼"}
        </span>
      </div>

    
      {open && (
        <div className="border border-top-0 rounded-bottom p-3">
          <div className="row g-3">
            {images.map((img, index) => (
              <div key={index} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <img
                  src={img}
                  alt="Placement Drive"
                  className="img-fluid rounded shadow-sm"
                  style={{
                    height: "190px",
                    width: "100%",
                    objectFit: "cover",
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

export default PlacementDrives;