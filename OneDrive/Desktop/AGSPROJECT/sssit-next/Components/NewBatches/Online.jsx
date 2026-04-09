"use client";

import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Rating from "../Implementation/Rating";
import Enquiry from "../Samall/Enquiry";
import CommonEnrollModel from "../Common/CommonEnrollModel";
import API from "../../Api";  

/* ⬅ ➡ Custom Arrows */
const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    style={{
      position: "absolute",
      left: "-40px",
      top: "50%",
      transform: "translateY(-50%)",
      background: "transparent",
      border: "none",
      fontSize: "34px",
      fontWeight: "700",
      color: "#004aad",
      cursor: "pointer",
      zIndex: 5,
    }}
  >
    &lt;
  </button>
);

const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    style={{
      position: "absolute",
      right: "-40px",
      top: "50%",
      transform: "translateY(-50%)",
      background: "transparent",
      border: "none",
      fontSize: "34px",
      fontWeight: "700",
      color: "#004aad",
      cursor: "pointer",
      zIndex: 5,
    }}
  >
    &gt;
  </button>
);

export default function Online() {
  const [coursesData, setCoursesData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  const rowsPerPage = 10;
  const DEFAULT_ZOOM_LINK = "https://zoom.us/join";

  /* ===== LOAD COURSES ===== */
  const loadCourses = useCallback(async () => {
    try {
      const res = await axios.get(
        `${API}/offline`
      );
      setCoursesData(res.data || []);
      setCurrentPage(1);
    } catch (error) {
      console.error("API Error:", error);
      setCoursesData([]);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  /* ===== FILTER + SEARCH ===== */
  const filteredCourses = coursesData
    .filter((course) => course.category === "online")
    .filter((course) =>
      course.courseName
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase())
    );

  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const currentRows = filteredCourses.slice(firstIndex, lastIndex);

  /* ===== SLIDER SETTINGS ===== */
  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 3,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2, slidesToScroll: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  const courses = [
    {
      title: "Full Stack .NET Core",
      img: "https://th.bing.com/th/id/OIP.MERgipPGCn4vWWU-FkCFTgHaD4?w=320&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      desc: "Code, Create, and Launch Apps with .NET Core & React/Angular.",
      rating: "5",
    },
    {
      title: "Full Stack Python",
      img: "https://th.bing.com/th/id/OIP.dz-AFeT8A14g0dd3-YYXjQHaEK?w=276&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      desc: " Build Dynamic Applications Using Python, Django, Flask, and Frontend Tools.",
      rating: "5",
    },
    {
      title: "Full Stack Java",
      img: "https://th.bing.com/th/id/OIP.cYgBQz7fgV31u40XVBOwbgHaEE?w=277&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      desc: " Develop Dynamic Applications Using Java, REST APIs, and Modern UI Frameworks.",
      rating: "4.5",
    },
    {
      title: "Full Stack Data Science & AI",
      img: "https://th.bing.com/th/id/OIP.LkPTmOWysQYcNxkdAgDQNwHaDt?w=289&h=175&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      desc: " Master Data Analysis & AI with Hands-On Deployment Skills.",
      rating: "4.5",
    },
    {
      title: "Full Stack Software Testing",
      img: "https://th.bing.com/th/id/OIP.Ac6eVU9BWAe9wXEyPwaSEgHaFN?w=289&h=202&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      desc: " Master Manual & Automation Testing for Real-World Projects.",
      rating: "5",
    },
    {
      title: "UI Full Stack with Angular",
      img: "https://th.bing.com/th/id/OIP.PHicNAlMXEdZGmKueLRqyQHaEO?w=291&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      desc: " Frontend Development in Angular with Seamless API Integration.",
      rating: "4.5",
    },
  ];

  return (
    <>
      {/* ===== BANNER ===== */}
      <section>
        <div
          className="text-center"
           style={{  background:"linear-gradient(135deg, #1e293b, #020617)", padding: "50px" }}
        >
          <h1 style={{ color: "#eeede9" }}>
             Interactive Online Sessions

          </h1>
          <p className="text-white">
             Professional Skill Development by Experienced Mentors

          </p>
        </div>
        <Rating />

        {/* DESCRIPTION */}
        <div className="container my-5">
          <h3 className="text-center mb-4" style={{ color: "#fd910d" }}>
            Online Training Program
          </h3>
          <p style={{ textAlign: "justify", lineHeight: "1.8" }}>
            At <strong>AGS  Education Institution</strong> Online software development training offers a flexible, instructor-guided learning journey that students can pursue at their own pace. Delivered through advanced virtual platforms, the program combines interactive lessons, video tutorials, and practical coding exercises accessible from anywhere. The curriculum covers essential programming languages, frameworks, and tools, blending theory with real-world application. Learners gain valuable experience through live Q&A sessions, discussion forums, and personalized feedback, while online labs and projects provide hands-on exposure. Regular assessments track progress, ensuring both convenience and quality. This approach empowers students to build strong, job-ready skills with the support of expert mentors and modern resources.
          </p>
        </div>

        
      </section>

      {/* ===== TABLE WITH SEARCH ===== */}
      <main className="container my-5">
        <div className="card p-3">

          {/* SEARCH BAR */}
          <div className="mb-3 d-flex justify-content-end">
            <input
              type="text"
              placeholder="Search Course..."
              className="form-control w-25"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <table className="table table-bordered table-hover mb-0">
            
            <thead className="text-center bg-primary text-white">
               <tr>
    <th  className="text-white" style={{ backgroundColor: "#fd910d" }} >S.No</th>
    <th className="text-white" style={{ backgroundColor: "#fd910d" }} >Course Name</th>
    <th className="text-white" style={{ backgroundColor: "#fd910d" }} >Date</th>
    <th className="text-white" style={{ backgroundColor: "#fd910d" }} >Time</th>
    <th className="text-white" style={{ backgroundColor: "#fd910d" }} >Action</th>
  </tr>
            </thead>
            <tbody>
              {currentRows.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4">
                    No online courses available
                  </td>
                </tr>
              ) : (
                currentRows.map((o, index) => (
                  <tr key={index}>
                    <td>{firstIndex + index + 1}</td>
                    <td>{o.courseName}</td>
                    <td>{o.date}</td>
                    <td>{o.time}</td>
                    <td className="text-center">
                      <a
                        href={o?.Zoom?.[0]?.zoomLink || DEFAULT_ZOOM_LINK}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-success btn-sm"
                      >
                        Join
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* ===== SLIDER ===== */}
       <div className="container my-5 position-relative">
      <div className="text-center mb-4">
        <h4 style={{ color: "#fd910d", fontWeight: "600" }}>
          Our Courses
        </h4>
      </div>

      <Slider {...sliderSettings}>
        {courses.map((c, i) => (
          <div key={i} className="px-2 px-md-3">
            <div className="card shadow-sm h-100">
              <img
                src={c.img}
                alt={c.title}
                className="card-img-top"
                style={{
                  height: "180px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">
                <h6 className="fw-bold mb-1">{c.title}</h6>
                <p className="text-muted small mb-2">{c.desc}</p>
              </div>

              <div className="card-footer d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
                <span>★★★★★ {c.rating}</span>

                <button
                  className="text-white btn btn-sm w-100 w-md-auto"
                  style={{ backgroundColor: "#fd910d" }}
                  onClick={() => {
                    setSelectedCourse(c.title);
                    setOpenModal(true);
                  }}
                >
                  Enroll
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Simple Modal */}
      {openModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: "rgba(0,0,0,0.5)", zIndex: 999 }}
        >
          <div className="bg-white p-4 rounded shadow" style={{ width: "300px" }}>
            <h5>Enroll in {selectedCourse}</h5>
            <p className="small text-muted">We will contact you soon.</p>

            <button
              className="btn btn-danger w-100"
              onClick={() => setOpenModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>

      <CommonEnrollModel
        show={openModal}
        onClose={() => setOpenModal(false)}
        courseName={selectedCourse}
      />

      <Enquiry />
    </>
  );
}