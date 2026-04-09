"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import API from "../../Api";    

export default function PlacedStudents() {
  const [placement, setPlacement] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPlacement();
  }, []);

  const getPlacement = async () => {
    try {
      const res = await axios.get(`${API}/placement`);
      setPlacement(res.data);
    } catch (error) {
      toast.error("Record not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="container mt-5">
        <div className="text-center">
          <h2>Placed Students</h2>
          <p>Explore new and trending free online courses.</p>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <h5>Loading...</h5>
          </div>
        ) : (
          <div className="row g-4">
            {placement.map((p) => (
              <div className="col-md-4 col-lg-3 col-6" key={p.rid}>
                <div className="placement-card">
                  <div className="image-wrapper">
                    <img
                      src={`${API}/placement/image/${p.simage}`}
                      alt={p.name}
                      className="placement-image"
                      onError={(e) =>
                        (e.target.src =
                          "https://via.placeholder.com/400x400?text=No+Image")
                      }
                    />

                    <div className="overlay">
                      <h3>{p.rid}</h3>
                      <h4>{p.name}</h4>
                      <p>Role: {p.role}</p>
                      <p>Company: {p.company}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Call Button */}
        <div className="text-center mt-4">
          <a href="tel:+917032703254" className="advisor-btn">
            Talk To Advisor: +91 7032703254
          </a>
        </div>
      </div>

      {/* CSS */}
      <style jsx>{`
        .image-wrapper {
          position: relative;
          overflow: hidden;
          border-radius: 15px;
          cursor: pointer;
        }

        .placement-image {
          width: 100%;
          height: 380px;
          object-fit: cover;
          border-radius: 15px;
          transition: transform 0.4s ease;
        }

        .image-wrapper:hover .placement-image {
          transform: scale(1.05);
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          opacity: 0;
          transition: all 0.3s ease-in-out;
          padding: 20px;
        }

        .image-wrapper:hover .overlay {
          opacity: 1;
        }

        .advisor-btn {
          display: inline-block;
          padding: 12px 25px;
          background: #0d6efd;
          color: white;
          border-radius: 8px;
          font-size: 18px;
          font-weight: 600;
          text-decoration: none;
          transition: 0.3s ease;
        }

        .advisor-btn:hover {
          background: #084298;
        }

        @media (max-width: 768px) {
          .placement-image {
            height: 250px;
          }
        }
      `}</style>
    </>
  );
}