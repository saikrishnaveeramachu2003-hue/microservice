"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Modal } from "react-bootstrap";
import "./Allcourses.css";
import { toast } from "react-toastify";
import Form from "./Form"; 
import API from "../../api";
export default function Allcourses() {
  const [courseList, setCourseList] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [show, setShow] = useState(false);

  const [mail, setMail] = useState({
    name: "",
    course: "",
    email: "",
    number: "",
  });


  const handleShow = () => {
    if (selectedCourse) {
      setMail({
        ...mail,
        course: selectedCourse.coursename,
      });
    }
    setShow(true);
  };

  const handleClose = () => setShow(false);

  function updatemail(e) {
    const { name, value } = e.target;
    setMail({ ...mail, [name]: value });
  }

  function save(e) {
    e.preventDefault();

    axios
      .post(`${API}/mail`, mail)
      .then(() => {
        toast.success("Enrolled Successfully!");
        setMail({
          name: "",
          course: "",
          email: "",
          number: "",
        });
        handleClose();
      })
      .catch(() => toast.error("Failed to submit"));
  }

  // LOAD COURSES LIST
  useEffect(() => {
    axios
      .get(`${API}/mycourse`)
      .then((res) => {
        setCourseList(res.data);
        if (res.data.length > 0) setSelectedCourse(res.data[0]);
      })
      .catch(() => toast.error("Error loading courses"));
  }, []);

  // LOAD COURSE DETAILS
  const loadCourseDetails = (id) => {
    axios
      .get(`${API}/mycourse/${id}`)
      .then((res) => setSelectedCourse(res.data))
      .catch(() => toast.error("Could not load details"));
  };

  return (
    <React.Fragment>
      {/* Header Image */}
      <div>
        <img
          src="https://nareshit.com/images/Full_Stack_Courses.jpg"
          alt=""
          className="w-100 px-5"
          height={450}
        />
      </div>

      <div className="row mt-4">
        
        {/* LEFT & RIGHT SIDE */}
        <div className="col-md-9">
          <div className="course-page-container">

            {/* LEFT SIDEBAR */}
            <aside className="course-sidebar">
              <h3 className="sidebar-title">Courses</h3>

              {courseList.map((c) => (
                <div
                  key={c.id}
                  className={`course-item ${selectedCourse?.id === c.id ? "active-course" : ""}`}
                  onClick={() => loadCourseDetails(c.id)}
                >
                  {c.coursename}
                </div>
              ))}
            </aside>

            {/* RIGHT COURSE DETAILS */}
            <main className="course-details">
              {selectedCourse ? (
                <>
                  <h2 className="course-title">{selectedCourse.coursename}</h2>

                  <img
                    src={selectedCourse.courseimage}
                    alt={selectedCourse.coursename}
                    className="course-banner"
                  />

                  <p>
                    <strong>Trainer:</strong> {selectedCourse.trainername}
                  </p>

                  <p>
                    <strong>Duration:</strong> {selectedCourse.duration}
                  </p>

                  <p>
                    <strong>Start Date:</strong> {selectedCourse.startdate}
                  </p>

                  <p>
                    <strong>Rating:</strong>{" "}
                    <span style={{ color: "gold" }}>
                      {"⭐".repeat(Math.round(selectedCourse.courserating))}
                    </span>
                  </p>

                  <Button onClick={handleShow} className="mt-3">
                    Enroll Now
                  </Button>
                </>
              ) : (
                <h3>Select a course to see details</h3>
              )}
            </main>
          </div>
        </div>

        {/* RIGHT SIDE FORM COMPONENT */}
        <div className="col-md-3">
          <Form />
        </div>
      </div>

      {/* ENROLL MODAL */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Enroll Now</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <form onSubmit={save}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={mail.name}
              onChange={updatemail}
              className="input-custom"
              required
            />

            <input
              type="text"
              name="course"
              placeholder="Course Name"
              value={mail.course}
              onChange={updatemail}
              readOnly
              className="input-custom"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={mail.email}
              onChange={updatemail}
              className="input-custom"
              required
            />

            <input
              type="text"
              name="number"
              placeholder="Mobile Number"
              value={mail.number}
              onChange={updatemail}
              className="input-custom"
              required
            />

            <Modal.Footer>
              <Button variant="danger" onClick={handleClose}>
                Cancel
              </Button>

              <Button type="submit" variant="success">
                Submit
              </Button>
            </Modal.Footer>
          </form>
        </Modal.Body>
      </Modal>
    </React.Fragment>
  );
}
