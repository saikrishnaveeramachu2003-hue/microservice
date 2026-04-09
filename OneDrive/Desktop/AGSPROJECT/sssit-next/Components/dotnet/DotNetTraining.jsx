"use client";

import Image from "next/image";
import Link from "next/link";


import DotNetKeypoints from "./DotNetKeypoints";
import DotOverview from "./DotOverview";
import DotUsage from "./DotUsage";
import DotDevelopment from "./DotDevelopment";
import DotJob from "./DotJob";
import DotSynopsis from "./DotSynopsis";
import DotTrend from "./DotTrend";
import DotTools from "./DotTools";
import DotSkillsDev from "./DotSkillsDev";
import DotJobopp from "./DotJobOpp";
import DotGuide from "./DotGuide";
import Companies from "../dotnet/companiesData";
import CurseCurriculum3 from "./Cursecurriculum3";
import Talktouss from "../testing-tools/TalkToUss";
import Rating from "../Implementation/Rating";

function DotNetTraining() {
  return (
    <>
      {/* ================= Banner ================= */}
      <section className="page-title-banner1">
        <div className="container-fluid">
          <div className="banner-row">
            <div className="banner-left">
              <h1 className="head">
                Top-Rated Dot Net Training in Hyderabad, Kukatpally & KPHB
              </h1>
              <p className="head-tagline">
                100% Job-Focused Training Led by Industry Experts with Assured Internship and Placement Support
              </p>
            </div>

            <div className="banner-right">
             <Image
  src="/Coures/dotnet_fullstack.webp"
  alt="DotNet Full Stack SSSIT"
  width={400}
  height={400}
  className="java-sssit"
  priority
/>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Rating Strip ================= */}
      <Rating />

      {/* ================= Training Section ================= */}
      <section className="Training">
        <div className="container">
         <h3>
  Best DotNet Training Institute by AGS Software Solutions
</h3>

<p>
  Our DotNet Training program at AGS Software Solutions is designed to
  take learners from the fundamentals to advanced concepts with
  practical, real-time project experience.
</p>

<p>
  <b>AGS Software Solutions</b> offers an industry-focused curriculum,
  hands-on training sessions, and dedicated placement assistance to
  help students build successful careers in the IT industry.
</p>
        </div>
      </section>

      {/* ================= View Batches ================= */}
      <section className="Training1">
        <h3><b>View Upcoming Training Batches</b></h3>

        <div className="view-batches">
          <Link href="/offline-training" className="batch-btn">
            Offline Batches
          </Link>

          <Link href="/online-training" className="batch-btn">
            Online Batches
          </Link>
        </div>
      </section>

      {/* ================= Curriculum Section ================= */}
     <section className="curriculum-section py-5">
  <div className="container">
    <div className="text-center mb-4">
      <h3 style={{ color: "#fd910d",fontSize:"26px",fontWeight:"600"}}><b>Project Oriented Course Curriculum</b></h3>
    </div>

    <div className="row">
      {/* LEFT SIDE */}
      <div className="col-12 col-lg-6">
        <CurseCurriculum3 />
      </div>

      {/* RIGHT SIDE */}
      <div className="col-12 col-lg-6">
        <Talktouss/>
      </div>
    </div>
  </div>
</section>

      {/* ================= Other Sections ================= */}
      <DotNetKeypoints />
      <DotOverview />
      <DotDevelopment />
      <DotUsage />
      <DotSynopsis />
      <DotJob />
      <DotTrend />
      <DotTools />
      <DotSkillsDev />
      <DotJobopp />
      <DotGuide />
        <Companies/>

      {/* ================= Styles ================= */}
      <style jsx global>{`
        .page-title-banner1 {
           margin-top: 0;
      padding-top: 20px;   /* decrease this */
     padding-bottom: 20px; /* decrease this */
     background: linear-gradient(90deg, #1BB3A8 0%, #0A6FC2 50%, #0E4FA8 100%);
        }

        .banner-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          flex-wrap: wrap;
        }

        .banner-left {
          flex: 1;
        }

        .banner-right {
          flex: 1;
          text-align: center;
        }

        .head {
          font-size: 26px;
          color: gold;
          font-weight: 700;
        }

        .head-tagline {
          color: white;
          margin-top: 15px;
        }

        .java-sssit {
          max-width: 100%;
          height: auto;
        }

        .rating-strip {
          background: #fff;
          padding: 25px 0;
          border-bottom: 1px solid #eee;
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
          gap: 12px;
        }

        .rating-text {
          font-size: 18px;
          font-weight: 600;
          color: #fd910d;
        }

        .Training {
          background: #f4f7fa;
          padding: 60px 15px;
          text-align: center;
        }

        .Training h3 {
        font-size:26px;
        font-weight:600;
          color: #fd910d;
          margin-bottom: 25px;
        }

        .Training1 {
          padding: 60px 15px;
          text-align: center;
        }
          .Training1 h3{
          font-size:26px;
          color: #fd910d;
          font-weight:600;
          }

        .batch-btn {
          padding: 12px 25px;
          margin: 10px;
          border: 2px solid  #8e68bf;
          border-radius: 10px;
          color: #fd910d;
          font-weight: 600;
          text-decoration: none;
          transition: 0.3s;
          display: inline-block;
        }

        .batch-btn:hover {
          background-color:" #8e68bf";
          color: #fd910d;
        }

        .curriculum-section {
          background: #f4f7fa;
          padding: 60px 15px;
        }

        .curriculum-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-top: 40px;
        }

        /* ===== MOBILE ===== */
        @media (max-width: 768px) {
          .head {
            font-size: 20px;
            text-align: center;
          }

          .head-tagline {
            text-align: center;
          }

          .banner-row {
            flex-direction: column;
          }

          .rating-wrapper {
            gap: 20px;
          }

          .batch-btn {
            width: 90%;
          }

          .curriculum-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}

export default DotNetTraining;