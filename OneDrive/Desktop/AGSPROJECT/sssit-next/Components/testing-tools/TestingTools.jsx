"use client";
import React from "react";
import Link from "next/link";
import Coursecurriculum8 from "./Coursecurriculum8";
import Tools from "./Tools";
import Enquiry from "../Samall/Enquiry";
import Rating from "../Implementation/Rating";

function TestingTools() {
  return (
    <>
      {/* Banner */}
      <div className="page-title-banner1">
        <div className="container-fluid">
          <div className="row">
            <div className="banner col-12">
              <h1 className="head">
                Top Software Testing Training Institute in Hyderabad
              </h1>
              <p className="head-tagline">
                100% Job-Oriented Training by Industry Experts with Guaranteed
                Internship and Placement Assistance!
              </p>
            </div>
          </div>
        </div>
      </div>

        {/* ======= Rating Strip ======= */}
      <Rating/>
{/* Training Content */}
<div className="Training">
  <div className="container">
    {/* Heading */}
    <div className="row">
      <div className="col-12 text-center">
        <h5>
          Top Software Testing Training Institute in Hyderabad
        </h5>
      </div>
    </div>

    {/* Description */}
    <div className="row">
  <div className="col-12">
    <p>
      Software Testing Tools Training in Hyderabad, Kukatpally, and KPHB
      provides comprehensive learning from basic concepts to advanced
      automation testing techniques. The course includes practical sessions
      and real-time project examples to help learners understand how testing
      tools are used in real software development environments.
    </p>

    <p>
      <b>AGSIT Computer Education</b> is recognized as one of the leading
      institutes for Software Testing Tools training in KPHB and Kukatpally,
      Hyderabad. The training is delivered by highly qualified and
      industry-experienced instructors who focus on practical learning and
      industry-oriented skills. The program includes project-based scenarios
      and a curriculum designed to match current industry requirements for
      software testing professionals.
    </p>
  </div>
</div>
    {/* Manual Testing Heading */}
    <div className="row mt-4">
      <div className="col-12 text-center">
        <h5>Introduction to Manual Testing Concepts</h5>
      </div>
    </div>

    {/* Manual Testing Content */}
    <div className="row">
      <div className="col-12">
        <p>
            Manual testing is a software testing method where testers examine
  applications manually to detect defects and ensure that the system
  works according to requirements. The tester performs different test
  cases from the perspective of an end user and validates the
  functionality, usability, and reliability of the application based on
  a structured test plan.
        </p>

        <p>
          Before implementing automation testing, every software application
  typically undergoes manual testing to identify which test cases should
  be automated. Manual testing helps testers understand the system’s
  functionality and detect potential defects by applying different
  testing techniques. Using various manual testing approaches allows
  testers to discover a wide range of issues within the software
  application.
        </p>
      </div>
    </div>
  </div>
</div>



      {/* VIEW BATCHES */}
      <div className="Training1">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3><b>View Batches</b></h3>
            </div>
          </div>

          <div className="row">
            <div className="col-12 view-batches">
              <div className="batch-links">
                <Link href="/offline-training">Click Here for Offline Batches</Link>
              </div>
              <div className="batch-links">
                <Link href="/Online-Batches">Click Here for Online Batches</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

     
      <div className="curriculum-section">
        <div className="container">
          <div className="text-center mb-4">
            <h3 className="curriculum-heading">
              <b>Project Oriented Course Curriculum</b>
            </h3>
          </div>

          <div className="row align-items-start">
            <div className="col-md-7">
              <Coursecurriculum8 />
            </div>
          </div>
        </div>
      </div>
      <Tools/>
      <Enquiry/>

      {/* STYLES */}
      <style>{`
        .banner {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .page-title-banner1 {
        background: linear-gradient(135deg, #1e293b, #020617); 
          
        }

        .head {
          margin-top: 120px;
          font-size: 25pt;
          color: gold;
          font-weight: bolder;
        }

        .head-tagline {
          color: white;
          margin-bottom: 100px;
        }

        @media (max-width: 767px) {
          .head {
            margin-top: 0;
            font-size: 18pt;
            text-align: center;
          }
          .head-tagline {
            text-align: center;
          }
        }

        .rating-strip {
          background: #fff;
          padding: 18px 0;
          border-bottom: 1px solid #e5e5e5;
        }

        .rating-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 60px;
        }

        .rating-box {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .rating-box img {
          height: 28px;
        }

        .fb-logo {
          height: 30px;
        }

        .google-logo {
  height: 28px;      /* same as others */
  width: 90px;       /* IMPORTANT: constrain SVG width *//
  object-fit: contain;
}


        .rating-text {
          font-size: 20px;
          font-weight: 600;
          color: #fd901d;
        }

        .star {
          color: gold;
          font-size: 22px;
        }


        .Training {
          background-color: #f4f7fa;
          padding: 50px 0;
        }

        .Training h5 {
          font-weight:600;
          color: #fd901d;
          margin-bottom: 15px;
          font-size:26px;
        }

        /* VIEW BATCHES */
        .Training1 {
          padding: 50px 0;
          background-color: #fff;
        }

        .Training1 h3 {
          text-align: center;
          color: #fd901d;
          margin-bottom: 30px;
          font-size:26px;
          font-weight:600;
        }

        .view-batches {
          display: flex;
          justify-content: center;
          gap: 25px;
          flex-wrap: wrap;
        }

        .batch-links a {
          min-width: 260px;
          padding: 14px 22px;
          font-size: 14px;
          color: #fd901d;
          border: 2px solid #fd901d;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 700;
          transition: all 0.3s ease;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
        }

        .batch-links a:hover {
          background-color: #fd901d;
          color: #fff;
          transform: translateY(-2px);
        }

        /* CURRICULUM SECTION */
        .curriculum-section {
          background-color: #f4f7fa;
          padding: 50px 0;
        }

        .curriculum-heading {
          color: #fd901d;
          font-weight:600;
          font-size:26px;
        }

        @media (max-width: 576px) {
          .view-batches {
            flex-direction: column;
            align-items: center;
          }
          .batch-links a {
            width: 90%;
          }
        }

        
      `}</style>
    </>
  );
}

export default TestingTools;
