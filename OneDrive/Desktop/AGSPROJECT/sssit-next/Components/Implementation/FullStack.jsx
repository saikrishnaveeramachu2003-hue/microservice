"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Card, Button, Modal } from "react-bootstrap";
import { toast } from "react-toastify";
import Form from "./Form";
import "./Allcourses.css";
import API from "../../Api";

export default function FullStack() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [show, setShow] = useState(false);

  const [mail, setMail] = useState({
    name: "",
    course: "",
    email: "",
    number: "",
  });

  // OPEN MODAL
  const openEnrollModal = (course) => {
    setSelectedCourse(course);

    setMail((prev) => ({
      ...prev,
      course: course.coursename,
    }));

    setShow(true);
  };

  const closeEnrollModal = () => {
    setShow(false);
  };

  // UPDATE INPUT
  const updatemail = (event) => {
    const { name, value } = event.target;
    setMail((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SUBMIT ENROLL FORM
  const save = async (event) => {
    event.preventDefault();

    try {
      await axios.post(`${API}/mail`, mail);

      toast.success("Enrollment submitted successfully");

      setMail({
        name: "",
        course: "",
        email: "",
        number: "",
      });

      closeEnrollModal();
    } catch (error) {
      toast.error("Failed to submit enrollment");
    }
  };

  // FETCH COURSES
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get(`${API}/mycourse`);
        setCourses(res.data);
      } catch (error) {
        toast.error("Error while fetching courses");
      }
    };

    fetchCourses();
  }, []);

  return (
    <>
      {/* Banner */}
      <div>
        <img
          src="https://nareshit.com/images/Full_Stack_Courses.jpg"
          alt="Full Stack Courses"
          className="w-100"
          height={450}
        />
      </div>

      <div className="row mt-5 px-4">
        {/* LEFT SIDE */}
        <div className="col-md-9">
          <div className="d-flex flex-wrap justify-content-center gap-4">

            {courses
              .filter(
                (course) =>
                  course.category?.toLowerCase() === "full stack" ||
                  course.category?.toLowerCase() === "fullstack"
              )
              .map((course) => (
                <Card
                  key={course.id}
                  style={{
                    width: "17rem",
                    height: "30rem",
                    borderRadius: "15px",
                    overflow: "hidden",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                  }}
                >
                  <Card.Img
                    variant="top"
                    src={course.courseimage}
                    style={{ height: "220px", objectFit: "cover" }}
                  />

                  <Card.Body>
                    <Card.Title className="fw-bold text-primary">
                      {course.coursename}
                    </Card.Title>

                    <p>⭐ <strong>{course.courserating}</strong> / 5</p>
                    <p>👨‍🏫 Trainer: <strong>{course.trainername}</strong></p>
                    <p>⏳ Duration: <strong>{course.duration}</strong></p>
                    <p>📅 Start Date: <strong>{course.startdate}</strong></p>

                    <Button
                      className="w-100 mt-2"
                      variant="success"
                      onClick={() => openEnrollModal(course)}
                    >
                      Enroll Now
                    </Button>
                  </Card.Body>
                </Card>
              ))}
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="col-md-3">
          <div className="sticky-top" style={{ top: "20px" }}>
            <Form />
          </div>
        </div>
      </div>

      {/* MODAL */}
      <Modal show={show} onHide={closeEnrollModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            Enroll Now - {selectedCourse?.coursename}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <form onSubmit={save}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={mail.name}
              onChange={updatemail}
              className="form-control mb-2"
              required
            />

            <input
              type="text"
              name="course"
              value={mail.course}
              readOnly
              className="form-control mb-2"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={mail.email}
              onChange={updatemail}
              className="form-control mb-2"
              required
            />

            <input
              type="text"
              name="number"
              placeholder="Mobile Number"
              value={mail.number}
              onChange={updatemail}
              className="form-control mb-2"
              required
            />

            <Modal.Footer>
              <Button variant="outline-danger" onClick={closeEnrollModal}>
                Cancel
              </Button>

              <Button type="submit" variant="success">
                Submit Enrollment
              </Button>
            </Modal.Footer>
          </form>
        </Modal.Body>
      </Modal>
    </>
  );
}