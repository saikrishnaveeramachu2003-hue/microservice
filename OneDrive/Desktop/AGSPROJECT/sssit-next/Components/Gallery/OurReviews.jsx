"use client";
import { useEffect, useRef } from "react";

function OurReviews() {
  const widgetRef = useRef(null);

  
  return (
    <section className="reviews-section">
      <div className="reviews-header">
        <h2>What Our Students Say</h2>
        <p>Real experiences from our learners</p>
      </div>

      <div className="reviews-card">
        <div
          ref={widgetRef}
          className="sk-ww-google-reviews"
          data-embed-id="25649894"
        ></div>
      </div>

      <style>{`
        .reviews-section {
          padding: 80px 20px;
          background: #fd901d;
          color: white;
          text-align: center;
        }

        .reviews-header h2 {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 10px;
        }

        .reviews-header p {
          font-size: 1.1rem;
          opacity: 0.85;
          margin-bottom: 40px;
        }

        .reviews-card {
          max-width: 1100px;
          margin: auto;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(12px);
          border-radius: 20px;
          padding: 25px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.35);
          text-align:justify;
        }

        @media (max-width: 768px) {
          .reviews-header h2 {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </section>
  );
}

export default OurReviews;