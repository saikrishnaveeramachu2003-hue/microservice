"use client";
import React from "react";
import Talktouss from "../testing-tools/TalkToUss";

export default function contact() {
  return (
    <>
      <section className="contact-wrapper">

        {/* PAGE TITLE */}
        <div className="contact-title">Our Contact</div>

        {/* TOP SECTION */}
        <div className="top-row">

          {/* LEFT CONTACT DETAILS */}
          <div className="contact-left">
            <h2>
              We <span className="love">love</span> to help you
            </h2>
            <p className="sub-text">
              Explore new and trending free online courses.
            </p>

            <p><strong>Phone:</strong> +91 9866144861, 7032703254, 7032703253</p>
            <p><strong>Email:</strong> admin@sssit.info</p>
            <p>
              <strong>Location:</strong> MIG:224, II Floor, KPHB Metro Station,<br/>
              Beside R.S.Brother's, KPHB Main Road,<br/>
              Hyderabad - 500072, INDIA.
            </p>
          </div>

          {/* GOOGLE MAP */}
          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3617.0081686662706!2d78.39824297493733!3d17.493621783411776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91ecbbcd95d3%3A0x63515661d0fd15b3!2sSSSIT!5e1!3m2!1sen!2sin!4v1764268671631!5m2!1sen!2sin"
              loading="lazy"
              title="AGS IT Location"
            />
          </div>
        </div>
        {/* BOTTOM SECTION */}
<div className="container">
  <div className="row align-items-center g-4">

    {/* LEFT IMAGE SECTION */}
    <div className="col-12 col-md-6">
      <div className="image-section text-center">
        <h2>
          We <span className="love">❤️ Love ❤️</span> AGS
        </h2>

        <div className="image-container">
          <img
            src="https://th.bing.com/th?q=Contact+Information&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.3&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247"
            alt="students"
            className="img-fluid"
          />
          <div className="hearts">
            <span>❤️</span>
            <span>💖</span>
            <span>💘</span>
          </div>
        </div>
      </div>
    </div>

    {/* RIGHT FORM SECTION */}
    <div className="col-12 col-md-6">
      <div className="contact-form">
        <Talktouss />
      </div>
    </div>

  </div>
</div>
        
        

      </section>

      {/* =================== STYLES =================== */}
      <style jsx>{`
        .contact-wrapper {
          padding: 60px 20px;
          font-family: 'Poppins', sans-serif;
          background: #f4f7fa;
        }

        .contact-title {
          text-align: center;
          font-size: 28px;
          font-weight: 700;
          color: #004aad;
          margin-bottom: 40px;
        }

        .top-row {
          display: flex;
          gap: 30px;
          margin-bottom: 60px;
          flex-wrap: wrap;
        }

        .contact-left {
          flex: 1;
          background: #fff;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
        }

        .contact-left h2 {
          color: #004aad;
          margin-bottom: 15px;
        }

        .love {
          color: #ff4d6d;
        }

        .sub-text {
          color: #666;
          margin-bottom: 20px;
        }

        .contact-map {
          flex: 1;
        }

        .contact-map iframe {
          width: 100%;
          height: 350px;
          border-radius: 12px;
          border: none;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        .bottom-row {
          display: flex;
          gap: 30px;
          flex-wrap: wrap;
        }

        .image-section {
          flex: 1;
          text-align: center;
        }

        .image-container {
          position: relative;
          margin-top: 20px;
        }

        .image-container img {
          width: 100%;
          max-width: 400px;
        }

        .hearts span {
          position: absolute;
          font-size: 22px;
          animation: float 2s infinite ease-in-out;
        }

        .hearts span:nth-child(1) { top: 10%; left: 10%; }
        .hearts span:nth-child(2) { top: 30%; right: 10%; }
        .hearts span:nth-child(3) { bottom: 10%; left: 50%; }

        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0); }
        }

        .contact-form {
          flex: 1;
          background: #fff;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
        }

        .contact-form h2 {
          margin-bottom: 20px;
        }

        .bright {
          color: #004aad;
        }

        .contact-form input,
        .contact-form select,
        .contact-form textarea {
          width: 100%;
          padding: 12px;
          margin-bottom: 15px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
        }

        .contact-form textarea {
          min-height: 100px;
          resize: none;
        }

        .submit-btn {
          width: 100%;
          padding: 12px;
          background: #004aad;
          color: #fff;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: 0.3s;
        }

        .submit-btn:hover {
          background: #003580;
        }

        @media (max-width: 768px) {
          .top-row,
          .bottom-row {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}