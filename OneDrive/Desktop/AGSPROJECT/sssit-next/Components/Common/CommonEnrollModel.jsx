"use client";

import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";

/* ================= COURSE OPTIONS ================= */
const COURSE_OPTIONS = [
  "Python Full Stack with AI",
  "Java Full Stack with AI",
  "Data Science with Gen AI",
  "Data Analytics",
  "UI Full Stack",
  ".Net Core Full Stack",
  "Python with AI Integration",
  "Java with DSA",
  "Advanced Java with Spring Boot",
  "React JS",
  "Tally Prime",
  "MS Office",
  "DotNET Full Stack",
  "Java Full Stack",
  "Python Full Stack",
  "UI Full Stack with Angular",
  "Front End Development with React",
  "Software Testing (Manual & Automation)",
  "AWS, Azure & DevOps",
];

/* ================= BATCH OPTIONS ================= */
const BATCH_OPTIONS = [
  "Morning (7 AM - 9 AM)",
  "Afternoon (12 PM - 2 PM)",
  "Evening (6 PM - 8 PM)",
];

export default function CommonEnrollModel({
  show,
  onClose,
  courseName = "",
}) {
  const [mail, setMail] = useState({
    name: "",
    course: "",
    batch: "",
    email: "",
    number: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (courseName) {
      setMail((prev) => ({ ...prev, course: courseName }));
    }
  }, [courseName]);

  function updatemail(e) {
    const { name, value } = e.target;
    setMail((prev) => ({ ...prev, [name]: value }));
  }

  async function save(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:5700/mail", mail);
      toast.success("Enrolled Successfully!");
      setMail({
        name: "",
        course: "",
        batch: "",
        email: "",
        number: "",
      });
      onClose();
    } catch (error) {
      toast.error("Failed to submit");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title className="w-100 text-center" style={{ color: "#fd910d" }}>
          Countact Us
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={save}>
        <Modal.Body>
          <Row className="g-3">
            <Col xs={12}>
              <Form.Control
                type="text"
                name="name"
                placeholder="Full Name"
                value={mail.name}
                onChange={updatemail}
                required
              />
            </Col>

            <Col xs={12}>
              <Form.Select
                name="course"
                value={mail.course}
                onChange={updatemail}
                required
              >
                <option value="">Select Course</option>
                {COURSE_OPTIONS.map((course, index) => (
                  <option key={index} value={course}>
                    {course}
                  </option>
                ))}
              </Form.Select>
            </Col>

            <Col xs={12}>
              <Form.Select
                name="batch"
                value={mail.batch}
                onChange={updatemail}
                required
              >
                <option value="">Select Batch</option>
                {BATCH_OPTIONS.map((batch, index) => (
                  <option key={index} value={batch}>
                    {batch}
                  </option>
                ))}
              </Form.Select>
            </Col>

            <Col xs={12}>
              <Form.Control
                type="email"
                name="email"
                placeholder="Email Address"
                value={mail.email}
                onChange={updatemail}
                required
              />
            </Col>

            <Col xs={12}>
              <Form.Control
                type="tel"
                name="number"
                placeholder="Mobile Number"
                value={mail.number}
                onChange={updatemail}
                required
              />
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" variant="success" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}