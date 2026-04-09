"use client";

import Image from "next/image";
import CourseCurriculum2 from "./Coursecurriculum2";
import PythonKeypoints from "./PythonKeypoints";
import PythonOverview from "./PythonOverview";
import PythonDevelopment from "./PythonDevelopment";
import PythonUsage from "./PythonUsage";
import PythonSynopsis from "./PythonSynopsis";
import PythonJob from "./PythonJob";
import PythonMarketTrend from "./PythonMarketTrend";
import PythonToolsCovered from "./PythonToolsCovered";
import SkillsDev from "./SkillsDev" ;
import JobOpp from "./JobOpp";
import PythonGuide from "./PythonGuide";
import Companies from "../python/companiesData";
import Enquiry from "../Samall/Enquiry";
import Talktouss from "../testing-tools/TalkToUss";
import Rating from "../Implementation/Rating";

function PythonTraining() {
  return (
    <>
      {/* ===== Banner Section ===== */}
      <section className="page-title-banner1">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-lg-7 text-center text-lg-start">
              <h1 className="head">
                Top-Rated IT Training Center in Hyderabad
              </h1>
              <p className="head-tagline">
                 Career-Focused IT Training with Expert Mentorship and Internship Opportunities

              </p>
            </div>

            <div className="col-12 col-lg-5 text-center mt-4 mt-lg-0">
              <Image
                src="/Coures/python_fullstack.webp"
                alt="Python Full Stack SSSIT"
                className="img-fluid banner-img"
                width={500}
                height={450}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== Rating Strip ===== */}
     <Rating/>

      {/* ===== About Training ===== */}
      <section className="Training">
        <div className="container">
          <h3>
            Top-Rated IT Training Center in Hyderabad, Kukatpally & KPHB
          </h3>
          <p>
            At AGS Computer Education, we provide Python Training from beginner to expert level, designed to help you master programming with confidence.
          </p>
          <p>
            With highly skilled trainers, you’ll learn Python the way it’s used in the real world. The curriculum is taught to match industry benchmarks, preparing you for a successful career as a Python developer.

          </p>
        </div>
      </section>

      {/* ===== View Batches ===== */}
      <section className="Training1">
        <div className="container text-center">
          <h3> Enroll in Upcoming Sessions</h3>
          <div className="view-batches mt-5">
            <a href="/offline-training" className="batch-btn">
              Offline Batches
            </a>
            <a href="/online-training" className="batch-btn">
              Online Batches
            </a>
          </div>
        </div>
      </section>

      {/* ===== Curriculum + Enquiry ===== */}
      <section className="curriculum-section">
        <div className="container">
          <h3 className="text-center  mb-4"style={{}}>
            Project Oriented Course Curriculum
          </h3>
          <div className="row g-4">
            <div className="col-12 col-lg-6">
              <CourseCurriculum2 />
            </div>
            <div className="col-12 col-lg-6">
              <Talktouss />
            </div>
          </div>
        </div>
      </section>

      {/* ===== Other Sections ===== */}
      <PythonKeypoints />
      <PythonOverview />
      <PythonDevelopment />
      <PythonUsage />
      <PythonSynopsis />
      <PythonJob />
      <PythonMarketTrend />
      <PythonToolsCovered />
      <SkillsDev />
      <JobOpp />
      <PythonGuide />
      <Companies />

      {/* ===== Styles ===== */}
      <style>{`
        /* Banner */
        .page-title-banner1 {
          background: linear-gradient(135deg, #1e293b, #020617);
          padding: 80px 0;
        }

        .head {
          color: gold;
          font-size: 30px;
          font-weight: bold;
        }

        .head-tagline {
          color: #fff;
          margin-top: 15px;
        }

        .banner-img {
          max-height: 280px;
          object-fit: contain;
        }

        /* Rating */
        .rating-strip {
          background: #fff;
          padding: 20px 0;
          border-bottom: 1px solid #eee;
        }

        .rating-wrapper {
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
        }

        .rating-box {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .rating-logo {
          height: 25px;
        }

        .rating-text {
          font-weight: 600;
          color: #fd901d;
        }

        /* Training */
        .Training {
          background: #f4f7fa;
          padding: 60px 0;
          
        
        }

        .Training h3 {
          text-align: center;
          color: #fd910d;
          margin-bottom: 30px;
          font-weight: 600;
          font-size:26px;
        }

        .Training p {
          text-align: justify;
        }

        /* View Batches */
        .Training1 {
          padding: 60px 0;
          color: #fd910d;
          font-weight: 600;
          
        }

        .batch-btn {
          padding: 12px 25px;
          border: 2px solid #fd901d;
          border-radius: 8px;
          color: #fd901d;
          text-decoration: none;
          font-weight: 600;
          margin: 10px;
          transition: 0.3s;
        }

        .batch-btn:hover {
          background: #fd901d;
          color: #fff;
        }

        /* Curriculum */
        .curriculum-section {
          background: #f4f7fa;
          padding: 60px 0;
        }

        /* Mobile */
        @media (max-width: 768px) {
          .head {
            font-size: 22px;
            text-align: center;
          }

          .head-tagline {
            text-align: center;
          }

          .banner-img {
            max-height: 200px;
          }

          .rating-wrapper {
            gap: 20px;
          }
            .curriculum-section h3{
             color: #fd910d;
             font-weight: 600;
             font-size:26px;

            }
        }
          
          
            
          }
      `}</style>
    </>
  );
}

export default PythonTraining;