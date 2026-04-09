"use client";

import React from "react";

export default function WedCourses() {
  return (
    <section
      className="py-5 d-flex justify-content-center"
      aria-labelledby="website-design-heading"
    >
      <div className="container">
        <article className="bg-white rounded-4 shadow-sm p-4 p-md-5">

          {/* ===== TOP CONTENT ===== */}
          <div className="row align-items-center mb-4">
            <div className="col-md-4 text-center mb-3 mb-md-0">
              <img
                src="https://th.bing.com/th/id/OIP.W4Xf-aY1pOMEvUcDmg6kOgHaEK?w=306&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
                alt="Professional website designing and development services"
                className="img-fluid"
                loading="lazy"
                width="320"
                height="240"
              />
            </div>

            <div className="col-md-8">
              <h2
                id="website-design-heading"
                className="h5" style={{ color: "#fd910d", }}
              >
                Dream Beyond Limits, Build Beyond Boundaries
              </h2>

              <p className="text-muted mt-3 mb-0">
                 
                 We design visually appealing websites backed by smart strategies that drive engagement, boost conversions, and support long-term business growth.

              </p>
            </div>
          </div>

          {/* ===== BOTTOM CONTENT ===== */}
          <div className="row justify-content-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <h3 className="h5  fw-bold"  style={{ color: "#fd910d", }}>
                Web Development & Design Solutions
              </h3>
              <p className="text-muted">
                Leveraging advanced web design technologies empowers your business to build a stronger digital presence and deliver enhanced user experiences.
              </p>
            </div>

            <div className="col-md-6 text-center">
              <h3 className="h5  fw-bold"  style={{ color: "#fd910d", }}>
                 Mobile-Optimized Web Platforms

              </h3>
<ul className="list-unstyled text-muted mb-0">
  <li className="mb-2">• Responsive Mobile Interfaces
</li>
  <li className="mb-2">• The Future Belongs to Responsive Design
</li>
  <li className="mb-2">•  Enhanced User Experience
</li>
  <li>•  Optimized Conversion Performance
</li>
</ul>   </div>
          </div>

        </article>
      </div>
    </section>
  );
}