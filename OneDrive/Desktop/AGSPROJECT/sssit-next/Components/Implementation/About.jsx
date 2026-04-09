"use client";
import React from "react";

function About() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero-section text-center">
        <h1 className="hero-title">
          Best Software Training Institute in Hyderabad
        </h1>

        <p className="hero-subtitle">
          100% Job-Oriented Training by Industry Experts with Guaranteed
          Internship and Placement Assistance!
        </p>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-5 bg-light mt-2 about-section">
        <div className="container">
          <div className="row">

            {/* LEFT CONTENT */}
            <div className="col-lg-6 col-md-12 mb-4">
              <h3 className="section-heading mt-4">
                Our Story – Our Strength
              </h3>

              <p>
                SSSIT Solutions has been committed to providing the highest quality,
                need-based training to its clients. We are a 100% Economic Empowerment
                Company, driven by our team’s passion for education, training, and
                development with complete commitment to excellence.
              </p>

              <h3 className="section-heading mt-4">
                About – What We Believe
              </h3>

              <p>
                We believe that the rich learning process our programs offer can bring
                powerful and positive transformation in individuals, student
                communities, educational institutions, and corporate organizations.
              </p>

              <p>
                Our courses are tailored to client requirements with a flexible
                structure designed to match available time and budget. SSSIT develops
                its own training material that competes with reputed market standards
                and provides both online and on-site training solutions.
              </p>

              <p>
                We pursue the highest quality across all training programs by ensuring
                relevant, industry-aligned content, expert facilitators, and an
                innovative, visionary learning approach.
              </p>

              <p>
                With a proven track record, we deliver responsive, high-quality courses
                across corporate sectors, customized to timelines and budgets.
              </p>
            </div>

            {/* RIGHT IMAGE */}
            <div className="col-lg-6 col-md-12 text-center">
              <img
                src="https://www.sssit.info/images/SSS_IT_AboutUs.webp"
                alt="SSSIT services including web development, software development, training programs"
                className="img-fluid about-image mt-5"
                loading="lazy"
                width="600"
                height="450"
              />
            </div>

          </div>
        </div>
      </section>

      {/* STYLES */}
      <style jsx>{`
        .hero-section {
          background-color: #004aad;
          padding: 50px 15px;
          font-family: 'Poppins', 'Segoe UI', sans-serif;
        }

        .hero-title {
          color: #ffd700;
          font-size: clamp(1.5rem, 4vw, 2.5rem);
          font-weight: 700;
        }

        .hero-subtitle {
          color: white;
          margin-top: 10px;
        }

        .about-section {
          font-family: 'Poppins', 'Segoe UI', sans-serif;
        }

        .section-heading {
          color: #004aad;
          font-weight: 600;
          font-size: 18px;
        }

        .about-section p {
          text-align: justify;
          line-height: 1.8;
          font-size: 15px;
          color: #555;
        }

        .about-image {
          border-radius: 12px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }

        /* Mobile Optimization */
        @media (max-width: 768px) {
          .about-section p {
            font-size: 14px;
            text-align: justify;
          }

          .section-heading {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
}

export default About;