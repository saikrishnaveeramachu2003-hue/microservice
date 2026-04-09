import React from "react";


function ADaddons() {
  return (
    <>
      {/* ===== Course Includes ===== */}
     <section className="includes">
  <div className="container">
    <div className="row mb-3">
      <div className="col-12">
        <h3>AWS & DevOps Training Highlights</h3>
      </div>
    </div>

    <div className="row">
      {[
        "120+ Hours of Instructor-Led Training",
        "Extensive Hands-On Practice Sessions",
        "Industry-Based Real-Time Use Cases",
        "Flexible Batch Timings (Online & Classroom)",
        "One-on-One Doubt Resolution Support",
        "Professional Career & Interview Guidance",
      ].map((text, i) => (
        <div key={i} className="col-12 col-sm-6 col-md-4 mt-2">
          <p className="include-item">
            <span className="dot"></span>
            <span className="text">{text}</span>
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* ===== Add-ons Section ===== */}
      <section className="digi">
  <div className="container">
    <div className="row">
      <div className="col-12">
        <h4 className="addon-title">
          <span>Additional Learning Benefits</span>
        </h4>

        <p className="addon-desc">
          To help students become job-ready, we also provide the following
          essential supporting skills as <b>FREE</b> add-on training programs.
        </p>

        <div className="addon_list">
          <ul>
            <li>Linux Fundamentals</li>
            <li>Computer Networking Basics</li>
            <li>Professional Resume Building</li>
            <li>Technical Mock Interview Preparation</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* ===== Styles ===== */}
      <style>{`
        /* Includes */
        .includes {
          padding: 50px 0;
          background: #f9fbff;
        }

        .includes h3 {
          color: #FD901d;
          font-weight:600;
          margin-bottom: 20px;
          font-size:26px;
        }

        .include-item {
          display: flex;
          align-items: center;
          font-size: 15px;
          color: #333;
        }

        .include-item .text {
          margin-left: 12px;
        }

        .dot {
          height: 8px;
          width: 8px;
          background-color: #FD901d;
          border-radius: 50%;
          display: inline-block;
          flex-shrink: 0;
        }

        /* Add-ons */
        .digi {
          padding: 50px 0;
          background: #ffffff;
         
          font-weight:600;

        }

        .addon-title {
          color: #FD901d;
          font-weight:600;
          display: flex;
          align-items: center;
          gap: 10px;
           font-size:26px;
        }

        .addon-title img {
          width: 28px;
          height: auto;
        }

        .addon-desc {
          margin-top:10px;
          font-size: 15px;
          color: #444;
        }

        .addon_list ul {
          padding: 0;
          margin-top: 25px;
          list-style: none;
        }

        .addon_list ul li {
          display: inline-block;
          margin: 10px;
          padding: 10px 20px;
          border: 1px solid #ccc;
          border-left: 3px solid #FD901d;
          font-size: 14px;
          font-weight: 600;
          width: 160px;
          text-align: center;
          box-shadow: 0 4px 6px #e8e8e8;
          background: #fff;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .addon_list ul li {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}

export default ADaddons;
