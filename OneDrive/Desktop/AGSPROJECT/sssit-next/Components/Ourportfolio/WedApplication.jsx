"use client";

import React from "react";

export default function WedApplication() {
  return (
    <section
      className="py-5 d-flex justify-content-center"
      aria-labelledby="web-application-heading"
    >
      <div className="container">
        <article className="bg-white rounded-4 shadow-sm p-4 p-md-5">

          <div className="row align-items-center">
            {/* ===== IMAGE ===== */}
            <div className="col-md-4 text-center mb-4 mb-md-0">
              <img
                src="https://miro.medium.com/max/1024/1*GaBtlHe240ZkwlcBrFczgQ.jpeg"
                alt="Web application development services"
                className="img-fluid"
                loading="lazy"
                width="360"
                height="280"
              />
            </div>

            {/* ===== CONTENT ===== */}
            <div className="col-md-8">
              <h2
                id="web-application-heading"
                className="h5 fw-bold " style={{ color: "#fd910d", }}>
                What is a Web Application?
              </h2>

              <p className="mt-3" style={{textAlign:"justify"}}>
                A web application is a server-based software solution that delivers functionality through a browser, enabling users to access it anytime, anywhere via the Internet.
              </p>

              <p className="text-muted" style={{textAlign:"justify"}}>
                 From enterprise systems to custom applications, we craft solutions using advanced platforms like .NET, PHP, Java, and Python to meet evolving business needs.

              </p>

              <p className="text-muted mb-0" style={{textAlign:"justify"}}>
                We deliver tailored web solutions across multiple sectors, leveraging modern platforms like .NET, SQL Server, and Angular to ensure scalability, security, and performance.

              </p>
            </div>
          </div>

        </article>
      </div>
    </section>
  );
}