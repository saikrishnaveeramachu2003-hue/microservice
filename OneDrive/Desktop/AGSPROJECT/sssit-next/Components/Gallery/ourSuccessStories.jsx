"use client";

import React, { useEffect, useState } from "react";

function OurSuccessStories() {
  const [open, setOpen] = useState(true);

  const videos = [
  ];

  // Load Instagram embed script once
  useEffect(() => {
    if (!window.instgrm) {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = () => {
        if (window.instgrm) window.instgrm.Embeds.process();
      };
      document.body.appendChild(script);
    }
  }, []);

  // Re-process when accordion opens
  useEffect(() => {
    if (open && window.instgrm) {
      setTimeout(() => {
        window.instgrm.Embeds.process();
      }, 300);
    }
  }, [open]);

  return (
    <div className="container my-4">
      {/* Accordion Header */}
      <div
        className="d-flex justify-content-between align-items-center px-3 py-2 rounded"
        style={{ background: "#dbeafe", cursor: "pointer" }}
        onClick={() => setOpen(!open)}
      >
        <h6 className="mb-0 fw-semibold"style={{color:"#fd901d"}}>
          Our Success Stories
        </h6>
        <span style={{ fontSize: "18px" }}>
          {open ? "▲" : "▼"}
        </span>
      </div>

      {open && (
        <div className="border border-top-0 rounded-bottom p-3">
          <div className="row g-3">
            {videos.map((video, index) => (
              <div
                key={index}
                className="col-12 col-sm-6 col-md-4 col-lg-3"
              >
                <div
                  className="instagram-card shadow rounded p-2 d-flex align-items-center justify-content-center"
                  style={{
                    height: "460px",
                    background: "#fff",
                    overflow: "hidden",
                  }}
                >
                  <div style={{ width: "100%", maxWidth: "320px" }}>
                    <blockquote
                      className="instagram-media"
                      data-instgrm-permalink={video}
                      data-instgrm-version="14"
                      style={{
                        width: "100%",
                        margin: "0 auto",
                      }}
                    ></blockquote>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .instagram-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .instagram-card:hover {
          transform: scale(1.03);
          box-shadow: 0 0 20px rgba(59,130,246,0.4);
        }
      `}</style>
    </div>
  );
}

export default OurSuccessStories;