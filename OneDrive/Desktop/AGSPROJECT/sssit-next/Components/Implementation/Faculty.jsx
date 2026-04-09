"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import API from "../../Api";  

export default function Faculty() {

  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      const res = await axios.get(`${API}/faculty`);
      setFaculty(res.data || []);
    } catch (error) {
      console.error("Faculty fetch error:", error);
      toast.error("Unable to load trainers");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="container mt-5">

        {/* Heading */}
        <div className="text-center mb-4">
          <h2>Trainers Profile</h2>
          <p>Explore new and trending free online courses.</p>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center">
            <p>Loading trainers...</p>
          </div>
        ) : (

          <div className="row g-4">

            {faculty.length === 0 ? (
              <div className="text-center">
                <p>No trainers found</p>
              </div>
            ) : (

              faculty.map((trainer) => (

               <div className="col-md-4 col-lg-3" key={trainer.rid || trainer.id || index}>
                  <div className="trainer-card">

                    <div className="image-wrapper">

                      <img
                        src={`${API }/faculty/image/${trainer.image}`}
                        alt={trainer.name}
                        loading="lazy"
                        className="trainer-image"
                      />

                      <div className="overlay">
                        <h4>{trainer.name}</h4>
                        <p>{trainer.role}</p>
                      </div>

                    </div>

                  </div>
                </div>

              ))

            )}

          </div>

        )}

      </div>

      {/* CSS */}
      <style jsx>{`

        .trainer-card {
          border: none;
          background: transparent;
        }

        .image-wrapper {
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          cursor: pointer;
        }

        .trainer-image {
          width: 100%;
          height: 380px;
          object-fit: cover;
          border-radius: 16px;
          transition: transform 0.4s ease;
        }

        .image-wrapper:hover .trainer-image {
          transform: scale(1.05);
        }

        .overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.65);
          backdrop-filter: blur(3px);

          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;

          text-align: center;
          color: #fff;

          opacity: 0;
          transform: translateY(20px);
          transition: all 0.35s ease;
          padding: 20px;
        }

        .image-wrapper:hover .overlay {
          opacity: 1;
          transform: translateY(0);
        }

        .overlay h4 {
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .overlay p {
          font-size: 1rem;
          margin: 0;
        }

      `}</style>
    </>
  );
}