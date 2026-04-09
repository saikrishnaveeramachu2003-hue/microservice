"use client";
import Rating from "../Implementation/Rating";
import Adons from "./Adons";
import Coursecurriculum9 from "./Coursecurriculum9";
import Enquiry from "../Samall/Enquiry";


function DigitalMarket() {
  return (
    <>
      {/* ======= Banner ======= */}
      <div className="page-title-banner1">
        <div className="container">
          <div className="banner text-center">
            <h1 className="head">
             Top Digital Marketing Training Institute in Hyderabad
            </h1>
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
          <h5 className="section-title">
            Top Digital Marketing Training Institute in Hyderabad
          </h5>


          <p>
           In today’s fast-growing digital world, mastering digital marketing is essential for business success.
          </p>


          <p>
             <b>AGS IT Computer Education</b> provides a well-structured digital
  marketing training program that covers essential concepts and
  practical strategies. In today’s fast-changing digital environment,
  mastering digital marketing skills is crucial for businesses and
  professionals who want to grow and stay competitive.
          </p>


          <p>
              Whether you are a beginner or an experienced professional, our training
  equips you with the practical skills, strategies, and hands-on
  experience required to succeed.
        
          </p>
        </div>
      </section>
      {/* ======= Why Pick Our Training ======= */}
     
<section className="why-training">
  <div className="container">
    <h5 className="section-title">
    Why Choose Our Digital Marketing Training?
    </h5>

    <ul className="why-list">
  <li>Learn from Digital Marketing Experts</li>
  <li>Step-by-Step Training from Basics to Advanced</li>
  <li>Real-Time Projects and Practical Exercises</li>
  <li>Online and Offline Training Available</li>
</ul>

<p className="why-note">
  Start your journey into the world of digital marketing and gain the
  knowledge and practical skills needed to succeed in today’s competitive
  digital landscape.
</p>



  </div>
</section>




      {/* ======= Components ======= */}
      <Adons />
      <Coursecurriculum9 />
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


        /* Training Content */
        .training-section {
          background: #f5f7fa;
          padding: 60px 0;
        }


        .training-section .container {
          max-width: 1100px;
        }


        .section-title {
          color: #fd901d;
          font-weight:600;
          margin-bottom: 20px;
          font-size:26px;
        }


        .training-section p {
          font-size: 15px;
          line-height: 1.8;
          margin-bottom: 14px;
          color: #333;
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
            /* Why Pick Our Training */
.why-training {
  background: #ffffff;
  padding: 50px 0;
}


.why-training .container {
  max-width: 1100px;
}


.why-training .section-title {
  color: #fd901d;
  font-weight: 700;
  margin-bottom: 20px;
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


        }
      `}</style>
    </>
  );
}


export default DigitalMarket; 