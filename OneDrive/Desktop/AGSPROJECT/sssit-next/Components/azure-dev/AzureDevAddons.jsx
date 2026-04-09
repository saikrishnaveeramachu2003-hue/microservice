"use client";
import React from "react";
import digiImg from "./free.webp";

function AzureDevAddons() {
  return (
    <>
      {/* ======= Course Includes ======= */}
      <section className="includes">
  <div className="container">
    <h3 className="section-title">What’s Included in the Azure DevOps Course</h3>

    <div className="row mt-4">
      <div className="col-sm-4 mb-3">
        <div className="include-item">120+ Hours of Expert-Led Training</div>
      </div>

      <div className="col-sm-4 mb-3">
        <div className="include-item">Extensive Hands-On Practice Sessions</div>
      </div>

      <div className="col-sm-4 mb-3">
        <div className="include-item">Real-World Project Scenarios</div>
      </div>

      <div className="col-sm-4 mb-3">
        <div className="include-item">Flexible Class Schedules</div>
      </div>

      <div className="col-sm-4 mb-3">
        <div className="include-item">Personalized Doubt Clarification</div>
      </div>

      <div className="col-sm-4 mb-3">
        <div className="include-item">Career & Interview Guidance</div>
      </div>
    </div>
  </div>
</section>

      {/* ======= Add-ons Section ======= */}
     <section className="addons">
  <div className="container">
    <h4 className="addon-title">
      <img src={digiImg} alt="free add-ons" />
      <span> Free Add-ons</span>
    </h4>

    <p className="addon-text">
      To succeed in today’s IT industry, professionals often need additional
      foundational skills along with their core technology training.
      Therefore, we provide the following add-on skill programs <b>FREE</b>
      to support your learning journey.
    </p>

    <p className="addon-text">
      These basic courses help strengthen your technical foundation and
      improve your chances of standing out in job interviews.
    </p>

    <ul className="addon-list">
      <li>Windows Fundamentals</li>
      <li>Networking Basics</li>
      <li>Professional Resume Preparation</li>
      <li>Mock Interview Practice</li>
    </ul>
  </div>
</section>

      {/* ======= Styles ======= */}
      <style>{`
        /* Section Titles */
        .section-title,
        .addon-title {
          color: #fd901d;
          font-weight: 700;
          margin-bottom: 20px;
        }

        /* Includes Section */
        .includes {
          padding: 50px 0;
          background: #f9fbff;
        }

        .include-item {
          background: #fff;
          border: 1px solid #e0e0e0;
          border-left: 4px solid #fd901d;
          padding: 14px 16px;
          font-size: 14px;
          font-weight: 600;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
        }

        /* Add-ons Section */
        .addons {
          padding: 50px 0;
          background: #ffffff;
        }

        .addon-title img {
          height: 28px;
          margin-right: 10px;
        }

        .addon-text {
          font-size: 14px;
          color: #444;
          margin-bottom: 10px;
        }

        .addon-list {
          list-style: none;
          padding: 0;
          margin-top: 20px;
        }

        .addon-list li {
          display: inline-block;
          margin: 8px 10px 8px 0;
          padding: 10px 18px;
          border: 1px solid #ccc;
          border-left: 3px solid #fd901d;
          font-size: 13px;
          font-weight: 600;
          background: #fff;
          box-shadow: 5px 5px 10px #e8e8e8;
        }

        @media (max-width: 768px) {
          .addon-list li {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}

export default AzureDevAddons;
