"use client";

import React from "react";

export default function ContentWritting() {
  return (
    <section
      className="py-5 d-flex justify-content-center"
      aria-labelledby="content-writing-heading"
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div className="container">
        <article className="bg-white rounded-4 shadow-sm p-4 p-md-5">

          <div className="row align-items-center">
            {/* IMAGE */}
            <div className="col-md-4 text-center mb-4 mb-md-0">
              <img
                src="https://www.sssit.info/images/SSS_It_Content_Writing.webp"
                alt="Professional content writing services for websites"
                className="img-fluid rounded-3"
                loading="lazy"
                width="360"
                height="280"
              />
            </div>

            {/* CONTENT */}
            <div className="col-md-8" style={{textAlign:"justify"}}>
              <h2
                id="content-writing-heading"
                className="h4 fw-bold "style={{ color: "#fd910d", }}
              >
                We Write Content for Websites
              </h2>

              <p className="text-muted">
                We specialize in crafting tailored website content that resonates with your target audience and drives measurable business growth.

              </p>

              <p className="text-muted">
                Our process involves developing tailored content, conducting keyword research, and optimizing for search engines to maximize reach and engagement.

              </p>

              <p className="text-muted mb-0">
               We craft engaging content designed to capture attention, encourage deeper exploration, and increase the chances of turning visitors into loyal customers. Our content strategy focuses on keeping users engaged longer, boosting conversions by nurturing interest and trust.

              </p>
            </div>
          </div>

        </article>
      </div>
    </section>
  );
}