"use client";
import React from "react";
import AzureDevAddons from "./AzureDevAddons";
import Coursecurriculum7 from "./Coursecurriculum7";
import Enquiry from "../Samall/Enquiry";
import Rating from "../Implementation/Rating";

function AzureDev() {
  return (
    <>
      {/* ======= Banner ======= */}
      <div className="page-title-banner1">
        <div className="container">
          <div className="banner text-center">
            <h1 className="head">Provides placement assistance and classroom/online options.</h1>
            <p className="head-tagline">
              100% Job-Oriented Training by Industry Experts with Guaranteed
              Internship and Placement Assistance!
            </p>
          </div>
        </div>
      </div>

      {/* ======= Rating Strip ======= */}
      <Rating/>

      {/* ======= Training Content ======= */}
      <section className="training-section">
        <div className="container">
          <h5 className="section-title">Azure & DevOps</h5>

          <p>
          Azure & DevOps training programs in Hyderabad are designed to teach cloud computing, automation, and continuous delivery practices used in modern IT companies. Many institutes in the KPHB and Kukatpally area provide industry-oriented training with practical labs and projects.
          </p>

          <p>
           AGSIT Computer Education is recognized as one of the leading institutes offering Azure & DevOps training in Hyderabad. The program is designed to help students and professionals gain practical knowledge of modern cloud and DevOps technologies used in IT companies.
          </p>

          <p>
         Microsoft Azure is a comprehensive cloud computing platform developed by Microsoft that provides a wide range of services to build, deploy, and manage applications through global data centers. According to Microsoft’s official documentation, Azure supports multiple cloud service models including Infrastructure as a Service (IaaS), Platform as a Service (PaaS), and Software as a Service (SaaS).
          </p>
        </div>
      </section>

      {/* ======= Why Choose Section ======= */}
      <section className="why-training">
        <div className="container">
          <h5 className="section-title">
          What Makes Our Azure DevOps Training Unique?
          </h5>
          <ul className="why-list">
  <li>Learn from Certified Azure & DevOps Experts</li>
  <li>Step-by-Step Training from Basics to Advanced</li>
  <li>Real-Time Projects and Practical Exercises</li>
  <li>Online and Classroom Training Options Available</li>
</ul>

<p className="why-note">
  Our Azure DevOps training program helps students and professionals build
  strong cloud and automation skills required for today’s IT industry and
  prepares them for real-world DevOps roles.
</p>

</div>
</section>


      {/* ======= Components ======= */}
      <AzureDevAddons />
      <Coursecurriculum7 />
      <Enquiry />

      {/* ======= Styles ======= */}
      <style>{`
        /* Banner */
        .page-title-banner1 {
          background: linear-gradient(135deg, #1e293b, #020617);
          padding: 120px 0 100px;
        }

        .head {
          font-size: 26px;
          color: gold;
          font-weight: 700;
        }

        .head-tagline {
          color: #fff;
          margin-top: 12px;
          font-size: 16px;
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

        .divider {
          width: 2px;
          height: 30px;
          background: #fd901d;
        }

        /* Training Section */
        .training-section {
          background: #f5f7fa;
          padding: 60px 0;
        }

        .training-section .container {
          max-width: 1100px;
        }

        .section-title {
          color: #fd901d;
          font-weight: 600;
          margin-bottom: 20px;
          font-size:26px;
        }

        .training-section p {
          font-size: 15px;
          line-height: 1.8;
          margin-bottom: 14px;
          color: #333;
        }

        /* Why Training */
        .why-training {
          background: #ffffff;
          padding: 50px 0;
        }

        .why-training .container {
          max-width: 1100px;
        }

        .why-list {
          list-style: disc;
          padding-left: 20px;
          margin-bottom: 20px;
        }

        .why-list li {
          font-size: 15px;
          margin-bottom: 10px;
          color: #333;
        }

        .why-note {
          font-size: 15px;
          font-weight: 500;
          color: #444;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .rating-wrapper {
            flex-direction: column;
            gap: 18px;
          }

          .divider {
            display: none;
          }

          .page-title-banner1 {
            padding: 60px 0;
          }

          .head {
            font-size: 20px;
          }
        }
      `}</style>
    </>
  );
}

export default AzureDev;
