"use client";

import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import Enquiry from "../Samall/Enquiry";
import Training from "../Ourportfolio/Training";
import Our from "../Ourportfolio/Out";
import Rating from "../Implementation/Rating";
import API from "../../Api"; 

export default function Offline() {
  const [offline, setOffline] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const rowsPerPage = 10;

  const loadOffline = useCallback(async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `${API}/offline`
      );

      setOffline(res.data || []);
      setCurrentPage(1);
    } catch (error) {
      console.error("Failed to fetch offline courses:", error);
      setOffline([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOffline();
  }, [loadOffline]);

  const filteredCourses = offline.filter(
    (course) => course.category === "offline" || course.category === " "
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCourses.length / rowsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const lastIndex = safePage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const currentRows = filteredCourses.slice(firstIndex, lastIndex);

  return (
    <>
      {/* ===== HEADER ===== */}
      <section>
        <div
          className="text-center"
          style={{  background:"linear-gradient(135deg, #1e293b, #020617)", padding: "50px" }}
        >
          <h1 style={{ color: "#ffffff" }}>
            Traditional Classroom Learning
          </h1>
          <p className="text-white">
           Industry-Driven Learning Path with Internship Opportunities and Placement Guidance
          </p>
        </div>
        <Rating/>
      </section>

      {/* ===== DESCRIPTION ===== */}
      <div className="container my-4">
        <h5
          style={{
            color: "#fd910d",
            fontWeight: "600",
            fontSize: "22px",
          }}
        >
          Offline Training Program
        </h5>

        <p style={{textAlign:"justify"}}>
           Classroom training in software development provides a structured, instructor-led environment where learners gain essential programming expertise. Experienced mentors deliver well-designed modules covering languages, frameworks, and modern tools, blending theory with practical application. Students engage in live coding exercises, assignments, and project-based learning to build confidence and real-world problem-solving skills. Collaborative discussions and group activities encourage teamwork, while personalized guidance ensures steady progress. Sessions are conducted in fully equipped labs or through advanced virtual platforms, giving learners access to the latest technologies. This immersive approach prepares participants to meet the challenges of professional software development with competence and creativity.

        </p>
      </div>

      {/* ===== TABLE ===== */}
      <main className="my-5 container">
        <p
          style={{
            color: "#fd910d",
            fontWeight: "600",
            fontSize: "22px",
          }}
        >
          Upcoming New Batches
        </p>

        <article className="card border-1">
          <header className="card-header bg-light text-center" style={{ color: "#fd910d" }}>
            <h5 className="mb-0 fw-semibold" >
              Offline Course Schedule
            </h5>
          </header>

          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle mb-0">
             <thead >
  <tr>
    <th  className="text-white" style={{ backgroundColor: "#fd910d" }} >S.No</th>
    <th className="text-white" style={{ backgroundColor: "#fd910d" }} >Course Name</th>
    <th className="text-white" style={{ backgroundColor: "#fd910d" }} >Date</th>
    <th className="text-white" style={{ backgroundColor: "#fd910d" }} >Time</th>
    <th className="text-white" style={{ backgroundColor: "#fd910d" }} >Faculty Name</th>
  </tr>
</thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="text-center py-4">
                      Loading courses...
                    </td>
                  </tr>
                ) : currentRows.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-4">
                      No offline courses available
                    </td>
                  </tr>
                ) : (
                  currentRows.map((o, index) => (
                    <tr key={index}>
                      <td>{firstIndex + index + 1}</td>
                      <td>{o.courseName}</td>
                      <td>{o.date}</td>
                      <td>{o.time}</td>
                      <td>{o.facultyname}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* ===== PAGINATION ===== */}
          <nav className="card-footer d-flex justify-content-center">
            <ul className="pagination mb-0">
              <li className={`page-item ${safePage === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() =>
                    setCurrentPage((p) => Math.max(1, p - 1))
                  }
                >
                  Previous
                </button>
              </li>

              <li className="page-item disabled">
                <span className="page-link">
                  Page {safePage} of {totalPages}
                </span>
              </li>

              <li
                className={`page-item ${
                  safePage === totalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() =>
                    setCurrentPage((p) =>
                      Math.min(totalPages, p + 1)
                    )
                  }
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </article>
      </main>

      <section>
        <Training />
      </section>

      <section>
        <Our />
      </section>

      <Enquiry />
    </>
  );
}