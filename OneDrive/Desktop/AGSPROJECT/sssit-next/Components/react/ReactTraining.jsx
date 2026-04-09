"use client";

import Coursecurriculum5 from "./Coursecurriculum5";
import ReactKeypoints from "./ReactKeypoints";
import ReactOverview from "./ReactOverview";
import ReactUsage from "./ReactUsage";
import ReactSynopsis from "./ReactSynopsis";
import ReactJob from "./ReactJob";
import ReactTrend from "./ReactTrend";
import ReactHiring from "./ReactHiring";
import Rating from "../Implementation/Rating";
import Talktouss from "../testing-tools/TalkToUss";
import Enquiry from "../Samall/Enquiry";

function ReactTraining() {
  return (
    <>
      <div className="page-title-banner1">
        <div className="container-fluid">
          <div className="row">
            <div className="col-8 ">
              <h1 className="head">
                 Leading Institute for React Development in Hyderabad
              </h1>
              <p className="head-tagline">
                Industry-Aligned Training with Assured Internship and Placement Support

              </p>
            </div>
            <div className="col-4  text-center mt-3">
              <img
                src="/Coures/react-training-sssit.webp"
                alt="React Full Stack SSSIT"
                className="img-fluid java-sssit"
                width={400}
                height={400}
              />
            </div>
          </div>
        </div>
      </div>

     <Rating/>

      {/* Training Section */}
      <div className="Training">
        <div className="container">
          <h3>
            Leading Institute for React Development in Hyderabad, Kukatpally &amp; KPHB
          </h3>
          <p>
            Comprehensive React Development Program in Hyderabad — designed to take learners from fundamentals to expert-level proficiency with real-time projects.


          </p>
          <p>
            <b>AGS Computer Education</b> Recognized as a top-rated React Training Institute in Hyderabad, highly recommended by successful learners.

          </p>
        </div>
      </div>

      {/* View Batches */}
      <div className="Training1">
        <div className="container text-center">
          <h3>
            <b>View Batches</b>
          </h3>

          <div className="view-batches">
            <div className="batch-links">
              <a href="/offline-training">Click Here for Offline Batches</a>
            </div>

            <div className="batch-links">
              <a href="/online-training">Click Here for Online Batches</a>
            </div>
          </div>
        </div>
      </div>

      {/* Curriculum */}
      <div style={{ background: "#f4f7fa" }}>
        <div className="container">
          <div className="text-center pt-4" style={{ color: "#fd901d" }}>
            <h3>
              <b>Project Oriented Course Curriculum</b>
            </h3>
          </div>

          <div className="row align-items-start mt-4">
            <div className="col-md-6">
              <Coursecurriculum5 />
            </div>
            <div className="col-md-6">
              <Talktouss />
            </div>
          </div>
        </div>
      </div>

      {/* Other Sections */}
      <ReactKeypoints />
      <ReactOverview />
      <ReactUsage />
      <ReactSynopsis />
      <ReactJob />
      <ReactTrend />
      <ReactHiring />
      <Enquiry/>

      {/* Styles */}
      <style jsx>{`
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
        }

        .java-sssit {
          height: 300px;
        }

        .rating-strip {
          background: #fff;
          padding: 20px 0;
          border-bottom: 1px solid #e5e5e5;
        }

        .rating-wrapper {
          display: flex;
          justify-content: center;
          gap: 60px;
          flex-wrap: wrap;
        }

        .rating-box {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .rating-text {
          font-size: 18px;
          font-weight: 600;
          color: #fd901d;
        }

        .star {
          color: gold;
          font-size: 20px;
        }

        .Training {
          background-color: #f4f7fa;
          padding: 50px 0;
        }

        .Training h3 {
          text-align: center;
          margin-bottom: 30px;
          color: #fd901d;
        }

        .Training1 {
          padding: 50px 0;
        }

        .batch-links a {
          padding: 10px 20px;
          border: 2px solid #fd901d;
          border-radius: 10px;
          color: #fd901d;
          font-weight: 700;
          text-decoration: none;
          display: block;
        }

        .view-batches {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        @media (max-width: 768px) {
          .head {
            margin-top: 0;
            text-align: center;
            font-size: 18pt;
          }

          .view-batches {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}

export default ReactTraining;