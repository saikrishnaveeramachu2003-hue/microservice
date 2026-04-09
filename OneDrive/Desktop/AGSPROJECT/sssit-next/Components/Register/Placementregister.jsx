"use client";
import Rating  from "../Implementation/Rating";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import API from "../../Api";  

export default function Placementregister() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API}/placementregister`)
      .then((res) => {
        setData(res.data || []);
      })
      .catch(() => {
        toast.error("Error loading placement registration data");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      {/* ===== HEADER ===== */}
      <section>
        <div
          className="text-center"
         style={{  background:"linear-gradient(135deg, #1e293b, #020617)", padding: "50px" }}
        >
          <h1 style={{ color: "#e9e8e4" }}>
            Advanced IT Skills Training Institute in Hyderabad
          </h1>
          <p className="text-white">
            100% Job-Oriented Training by Industry Experts with Guaranteed Internship and Placement Assistance!
          </p>
        </div>
          <Rating/>
      </section>

      {/* ===== CONTENT ===== */}
      <div className="container my-5">

        {loading ? (
          <div className="text-center py-5">
            <h5>Loading placement registrations...</h5>
          </div>
        ) : data.length === 0 ? (
          <div className="text-center py-5">
            <h5>No placement registrations available.</h5>
          </div>
        ) : (
          <div className="row g-4">
            {data.map((item) => (
              <div className="col-md-6" key={item.id || item.companyname}>
                <div className="card shadow-sm h-100">
                  <div className="card-body p-0">
                    <table className="table table-bordered mb-0">
                      <tbody>
                        <tr>
                          <th className="bg-light w-40">
                            Company Name
                          </th>
                          <td className="fw-semibold">
                            {item.companyname}
                          </td>
                        </tr>
                        <tr>
                          <th className="bg-light">
                            Educational Qualification
                          </th>
                          <td>{item.educationalqualification}</td>
                        </tr>
                        <tr>
                          <th className="bg-light">
                            Year of Pass Out
                          </th>
                          <td>{item.yearofpassout}</td>
                        </tr>
                        <tr>
                          <th className="bg-light">Salary</th>
                          <td>{item.salary}</td>
                        </tr>
                        <tr>
                          <th className="bg-light">Skill Sets</th>
                          <td>{item.skillset}</td>
                        </tr>
                        <tr>
                          <th className="bg-light">Bond</th>
                          <td>{item.bond}</td>
                        </tr>
                        <tr>
                          <th className="bg-light">
                            Registration Link
                          </th>
                          <td>
                            <a
                              href={item.registrationlink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-primary fw-medium"
                            >
                              Click Here to Register
                            </a>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </>
  );
}