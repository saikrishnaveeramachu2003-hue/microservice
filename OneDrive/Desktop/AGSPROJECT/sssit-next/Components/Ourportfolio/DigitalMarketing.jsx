"use client";

import React from "react";

function DigitalMarketing() {
  return (
    <section
      className="py-5 d-flex justify-content-center"
      aria-labelledby="web-application-heading"
    >
      <div className="container">
        <article className="bg-white rounded-4 shadow-sm p-4 p-md-5">

          <div className="row align-items-center">
            {/* IMAGE */}
            <div className="col-md-4 text-center mb-4 mb-md-0">
              <img
                src="https://www.sssit.info/images/SSS_It_Digital_Markting.webp"
                alt="Digital Marketing Services"
                className="img-fluid"
                loading="lazy"
                width="360"
                height="280"
              />
            </div>

            {/* CONTENT */}
            <div className="col-md-8">
              <h2
                id="web-application-heading"
                className="h5 fw-bold "style={{ color: "#fd910d", }}
              >
                Digital Marketing - Internet Marketing
              </h2>

              <p className="mt-3" style={{textAlign:"justify"}}>
                Our team builds versatile web applications across industries, leveraging a wide range of technologies including .NET, PHP, Java, Python, and more.

              </p>

              <p className="mt-3" style={{textAlign:"justify"}}>
               We have successfully delivered industry-specific solutions for academic institutions, gyms, construction firms, and corporate organizations, while also creating proprietary products powered by .NET, SQL Server, and Angular.
              </p>

            </div>
          </div>

        </article>
      </div>
    </section>
  );
}

export default DigitalMarketing;