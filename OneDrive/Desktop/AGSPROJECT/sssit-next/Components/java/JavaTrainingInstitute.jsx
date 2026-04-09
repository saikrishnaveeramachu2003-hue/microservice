"use client";
import CourseCurriculum from "./CourseCirriculum";
import Link from "next/link";

import Keypoints from "./Keypoints";

import Overview from "./Overview"
import Development from "./Development";
import Usage from "./Usage";
import Job from "./Job";
import Synopsis from "./Synopsis";
import MarketTrend from "./MarketTrend";
import ToolsCovered from "./ToolsCovered";
import SkillsDeveloped from "./SkillsDeveloped";
import Jobopportunities from "./Jobopportunities";
import Guide from "./Guide";
import Companies from "./companiesData";
import Talktouss from "../testing-tools/TalkToUss";
import Rating from "../Implementation/Rating";
function JavaTraining() {
  return ( 
    <>

      <div className="page-title-banner1">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 col-sm-8 ms-0">
              <h1 className="head">Top-Rated Java Training in Hyderabad, Kukatpally & KPHB</h1>
              <p className="head-tagline">
                100% Job-Focused Training Led by Industry Experts with Assured Internship and Placement Support
              </p>
            </div>
            <div className="col-12 col-sm-4 text-center mt-3">
              <img
                src="/Coures/java-fullstack-sssit.webp"
                alt="Java Full Stack AGS"
                className="img-fluid java-ags"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ======= Rating Strip ======= */}
     <Rating/>

      

      <div className="Training">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3 style={{ color: "#fd910d" }}>  Top-Rated Java Training in Hyderabad, Kukatpally & KPHB</h3>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
            <p>
  Best Java Training in Hyderabad, Kukatpally and KPHB. Java training in
  Kukatpally &amp; KPHB, Hyderabad covers topics from scratch to expert
  level with lots of real-time project examples.
</p>

<p>
  <b>AGS Software Solutions</b> is rated as one of the best Java Training
  Institutes in KPHB, Kukatpally and Hyderabad by trained students. Here
  trainers are highly qualified &amp; experienced in delivering Training
  and Development and provide the content as per industry expectations
  from a Java Developer. The Java Training classes consist of more
  project-oriented scenarios with an industry-aligned curriculum.
</p>
            </div>
          </div>
        </div>
      </div>

      
      <div className="Training1">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3 style={{ color: "#fd910d" }}>
                <b>View Upcoming Training Batches</b>
              </h3>
            </div>
          </div>
          <div className="row">
            <div className="col-12 view-batches">
              <div style={{ color: "#fd910d" }} className="batch-links">
                <Link href="/offline-training"> Offline Batches</Link>
              </div>
              <div className="batch-links">
                <Link href="/Online-Batches"> Online Batches</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

    <div style={{ background: "#f4f7fa" }}>
  <div
    className="text-center pt-3"
    style={{ color: "#fd910d" ,}}
  >
    <h3 style={{fontSize:"26px" , fontWeight:"600"}}><b>Project Oriented Course Curriculum</b></h3>
  </div>

  <div className="container">
    <div className="row align-items-start">
      
      <div className="col-md-6">
        <CourseCurriculum />
      </div>

      <div className="col-md-6">
       <Talktouss/>
      </div>

    </div>
  </div>
</div>

      <Keypoints/>
      <Overview/>
      <Development/>
      <Usage/>
      <Synopsis/>
      <Job/>
      <MarketTrend/>
      <ToolsCovered/>
      <SkillsDeveloped/>
      <Jobopportunities/>
      <Guide/>
      <Companies/>

      <style>{`
       .page-title-banner1{
       margin-top: 0;
      padding-top: 20px;   /* decrease this */
     padding-bottom: 20px; /* decrease this */
     background: linear-gradient(90deg, #1BB3A8 0%, #0A6FC2 50%, #0E4FA8 100%);
}

        .head {
            text-align: left;
            margin-top: 120px;
            font-size: 26px;
            color: gold;
            font-weight: bolder;
        }

        @media screen and (min-width: 50px) and (max-width: 767px) {
        .head{
            margin-top: 0 ;
            text-align: center ;
            font-size: 18pt ;
        }
        }

        .head-tagline {
            color: white;
            text-align: left;
        }

        .java-sssit{
            height: 300px;
        }

        .img-fluid {
            max-width: 100%;
            
        }

        .Training h3{
       
        text-align: center;
        margin-bottom: 30px;
        color: #004aad;
        font-size:26px;
        font-weight:600;
        }

        .Training p {
        margin-top: 0;
        margin-bottom: 1rem;
        }

        .Training{
        background-color: #f4f7fa;
        padding: 50px 0;
        }

         /* Rating Strip */
        .rating-strip {
          background: #fff;
          padding: 20px 0;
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
          gap: 10px;
        }

        .google-logo {
          width: 90px;
          height: 28px;
          object-fit: contain;
        }

        .fb-logo {
          height: 30px;
        }

        .jd-logo {
          height: 28px;
        }

        .rating-text {
          font-size: 18px;
          font-weight: 600;
          color: #004aad;
        }

        .star {
          color: gold;
          font-size: 20px;
        }


        .Training1 h3 {
         
          text-align: center;
          margin-bottom: 30px;
          color: "#fd910d";
           font-size:26px;
          font-weight:600;
        }

        .Training1 {
          padding: 50px 0;
         
        }

        .Training1 .batch-links {
          margin: 20px;
          display: inline-block;
          box-sizing: border-box;
        }

        .batch-links a {
          padding: 10px 20px;
          font-size: 12pt;
          color: #fd910d;
          background-color: transparent;
          text-decoration: none;
          border: 2px solid #fd910d;
          border-radius: 10px;
          text-align: center;
          transition: all .3s ease;
          box-shadow: 0 4px 6px #0000001a;
          font-weight: 700;
          display: block;
        }

        .view-batches {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 425px) {
          .view-batches {
            flex-direction: column; 
            align-items: center;   
          }

          .Training1 .batch-links {
            width: 90%;            
            margin: 10px 0;         
          }

          .batch-links a {
            font-size: 14pt;        
            padding: 12px;   
          }
        }
      `}</style>

    </>
  );
}

export default JavaTraining;