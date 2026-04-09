"use client";
import Image from "next/image";
import DataAnalyticsCareer from "./DataAnalyticsCareer"
import CourseCurriculumms from "./CourseCurriculumms";
import Rating from "../Implementation/Rating";
import Talktouss from "../testing-tools/TalkToUss";
function DataAnalytics() {
  return (
    <>

      <div className="page-title-banner1">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 col-sm-8">
              <h1 className="head"> Top Academy for Data Analytics Training in Hyderabad</h1>
              <p className="head-tagline">
               Career-Focused Training with Guaranteed Internship Opportunities
              </p>
            </div>
            <div className="col-12 col-sm-4 text-center mt-3">
              <img
                src="/Coures/dataanalytics.webp"
                alt="data-science Full Stack SSSIT"
                className="img-fluid java-sssit"
                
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
              <h3>Top Academy for Data Analytics Training in Hyderabad, Kukatpally &amp; KPHB</h3>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <p>
                Leading Data Analytics Training in Hyderabad (Kukatpally & KPHB) — covering concepts from beginner to advanced with practical, real-time project experience.

              </p>
              <p>
                <b>AGS Computer Education</b> Recognized as one of the leading Data Analytics Training Institutes in KPHB, Kukatpally, and Hyderabad, our program is highly rated by learners. With expert trainers who bring extensive industry experience, the curriculum is designed to meet real-world expectations of a Data Analyst. Classes emphasize project-based learning with an industry-aligned syllabus.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="Training1">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3>
                <b>View Batches</b>
              </h3>
            </div>
          </div>
          <div className="row">
            <div className="col-12 view-batches">
              <div className="batch-links">
                <a href="/offline-training">Click Here for Offline Batches</a>
              </div>
              <div className="batch-links">
                <a href="/online-training">Click Here for Online Batches</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ background: "#f4f7fa" }}>
  <div
    className="text-center pt-3 "
    style={{ color: "#fd901d", }}
  >
    <h3 className="header">Project Oriented Course Curriculum</h3>
  </div>

  <div className="container">
    <div className="row align-items-start">
      
      <div className="col-md-6">
        <CourseCurriculumms />
      </div>

      <div className="col-md-6">
        <Talktouss />
      </div>

    </div>
  </div>
</div>
      <DataAnalyticsCareer/> 

      <style>{`
        .page-title-banner1{
        margin-top: 0 ;
        padding-bottom: 0 ;
         background: linear-gradient(135deg, #1e293b, #020617) ;
        }

        .head {
            text-align: left;
            margin-top: 120px;
            font-size: 25pt;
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
        font-weight:600;
        text-align: center;
        margin-bottom: 30px;
        color: #fd901d;
        font-size:26px;
        }
        .header{
        font-size:26px;
        font-weigth:600;
         color: #fd901d;
        }

        .Training p {
        margin-top: 0;
        margin-bottom: 1rem;
        }

        .Training{
        background-color: #f4f7fa;
        padding: 50px 0;
        }

        .Training1 h3 {
          font-weight: 600;
          text-align: center;
          margin-bottom: 30px;
          color: #fd901d;
          font-size:26px;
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
          color: #fd901d;
          background-color: transparent;
          text-decoration: none;
          border: 2px solid #fd901d;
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
          color: #fd901d;
        }

        .star {
          color: gold;
          font-size: 20px;
        }
      `}</style>

    </>
  );
}

export default DataAnalytics;