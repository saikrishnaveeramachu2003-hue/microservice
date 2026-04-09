"use client";

import Coursecurriculum4 from "./Coursecurriculum4";
import AngularSynopsis from "./AngularSynopsis";
import AngularKeypoints from "./AngularKeypoints";
import AngularOverview from "./AngularOverview";
import AngularUsage from "./AngularUsage";
import AngularJob from "./AngularJob";
import AngularTrend from "./AngularTrend";
import AngularHiring from "./AngularHiring";
import Rating from "../Implementation/Rating";
import Talktouss from "../testing-tools/TalkToUss";
import Enquiry from "../Samall/Enquiry";

function AngularTraining() {
  return (
    <>
      {/* ================= HERO ================= */}
      <div className="page-title-banner1">
        <div className="container-fluid">
          <div className="row">
            <div className="col-8 ">
              <h1 className="head">
                Angular developer training with updated curriculum.
              </h1>
              <p className="head-tagline">
                100% Job-Oriented Training by Industry Experts with Guaranteed Internship and Placement Assistance!
              </p>
            </div>
            <div className="col-4  text-center mt-3">
              <img
                src="/Coures/angular-training-sssit.webp"
                alt="React Full Stack SSSIT"
                className="img-fluid java-sssit"
                width={400}
                height={400}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ================= RATING STRIP ================= */}
      <Rating/>

      {/* ================= TRAINING CONTENT ================= */}
      <section className="Training">
        <div className="container">
          <h3>
          Angular developer training with updated curriculum.
          </h3>

          <p>
           Learn Angular from fundamentals to advanced concepts with hands-on real-time project development.
          </p>

          <p>
           <b>AGS Computer Education </b>empowers students with an industry-relevant curriculum and practical project-based training.
          </p>
        </div>
      </section>

      {/* ================= VIEW BATCHES ================= */}
      <section className="Training1">
        <h3 style={{color:"#fd901d" }}>View Batches</h3>

        <div className="view-batches">
          <a href="/offline-training">Offline Batches</a>
          <a href="/online-training">Online Batches</a>
        </div>
      </section>

      {/* ================= CURRICULUM ================= */}
      <div className="container">
      <div className="row">
        
        <div className="col-6 curriculum">
      
        <h3 style={{color:"#fd901d" }}>Project Oriented Course Curriculum</h3>
        <Coursecurriculum4 />
      
      </div>
      <div className="col-6">
        <Talktouss/>

      </div>
      </div>
      </div>

      {/* ================= OTHER COMPONENTS ================= */}
      <AngularKeypoints />
      <AngularOverview />
      <AngularUsage />
      <AngularSynopsis />
      <AngularJob />
      <AngularTrend />
      <AngularHiring />
      <Enquiry/>
      

      {/* ================= STYLES ================= */}
      <style jsx>{`
        .page-title-banner1 {
          
        }

        .head {
          margin-top: 120px;
          font-size: 25px;
          color: gold;
          font-weight: bolder;
        }

        .head-tagline {
          color: white;
        }
        section {
          padding: 60px 20px;
        }

        .page-title-banner1 {
            
  
 background: linear-gradient(135deg, #1e293b, #020617);
          color: white;
        }
         

        .hero-container {
          max-width: 1200px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          flex-wrap: wrap;
        }

        .hero-text {
          flex: 1;
          min-width: 280px;
        }

        .hero-image {
          flex: 1;
          min-width: 250px;
          text-align: center;
        }

        .hero-img {
          width: 100%;
          max-width: 450px;
          height: auto;
        }

        .head {
          font-size: 32px;
          color: gold;
        }

        .rating-strip {
          background: #fff;
          border-bottom: 1px solid #eee;
        }

        .rating-wrapper {
          max-width: 900px;
          margin: auto;
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
        }

        .rating-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #fd901d;
          font-weight: 600;
        }

        .logo {
          width: 90px;
          height: auto;
        }

        .logo-small {
          width: 30px;
          height: auto;
        }

        .Training {
          background: #f4f7fa;
          text-align: center;
          
        }
          .Training h3{
          font-size:26px;
          color: #fd901d;
          font-weight: 600;

          }

        .Training1 {
          text-align: center;
        }
          

        .view-batches {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .view-batches a {
          padding: 12px 25px;
          border: 2px solid #fd901d;
          border-radius: 8px;
          text-decoration: none;
          color: #fd901d;
          font-weight: 600;
        }

        .view-batches a:hover {
          background: #fd901d;
          color: white;
        }

        .curriculum {
          background: #f4f7fa;
          text-align: center;
        }

        /* MOBILE */
        @media (max-width: 768px) {
          .hero-container {
            flex-direction: column;
            text-align: center;
          }

          .head {
            font-size: 22px;
          }

          .view-batches {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}

export default AngularTraining;