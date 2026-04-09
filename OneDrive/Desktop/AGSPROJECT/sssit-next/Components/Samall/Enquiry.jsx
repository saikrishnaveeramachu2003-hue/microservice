"use client";

import React, { useState } from "react";
import axios from "axios";
import { Button } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import API from "../../Api";    

export default function Enquiry() {
  const courses = [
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

  const batches = ["Morning", "Afternoon", "Evening", "Night"];

  const [formData, setFormData] = useState({
    name: "",
    course: "",
    batch: "",
    email: "",
    number: "",
    agree: false,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.number.length !== 10) {
      toast.error("Mobile number must be 10 digits");
      return;
    }

    if (!formData.agree) {
      toast.error("You must accept the Terms & Conditions");
      return;
    }

    setLoading(true);

    try {
      await axios.post(`${API}/mail`, formData);

      toast.success("Enquiry submitted successfully!");

      setFormData({
        name: "",
        course: "",
        batch: "",
        email: "",
        number: "",
        agree: false,
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit enquiry");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6">
              <h3 className=" mb-4 fw-bold" style={{ color: "#fa8c06" }}>
              Contact Us
              </h3>

              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control mb-3"
                  required
                />

                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="form-control mb-3"
                  required
                >
                  <option value="">Select Course</option>
                  {courses.map((course, index) => (
                    <option key={index} value={course}>
                      {course}
                    </option>
                  ))}
                </select>

                <select
                  name="batch"
                  value={formData.batch}
                  onChange={handleChange}
                  className="form-control mb-3"
                  required
                >
                  <option value="">Select Batch</option>
                  {batches.map((batch, index) => (
                    <option key={index} value={batch}>
                      {batch}
                    </option>
                  ))}
                </select>

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-control mb-3"
                  required
                />

                <input
                  type="tel"
                  name="number"
                  placeholder="Mobile Number"
                  value={formData.number}
                  onChange={handleChange}
                  className="form-control mb-3"
                  pattern="[0-9]{10}"
                  title="Enter 10 digit mobile number"
                  required
                />

                {/* ✅ Terms & Conditions Checkbox */}
<div className="form-check mb-3">
  <input
    type="checkbox"
    className="form-check-input"
    id="agree"
    name="agree"
    checked={formData.agree}
    onChange={handleChange}
    style={{
      accentColor: "#fd910d"
    }}
  />

  <label className="form-check-label" htmlFor="agree">
    I agree to the Terms & Conditions of <strong>AGS Computer Education</strong>
    and give acceptance for the <strong>Team - AGS Computer Education</strong>
    to reach me over Call, SMS, WhatsApp, and Email.
  </label>
</div>

                <Button
                  type="submit"
                  style={{ backgroundColor: "#fd910d", borderColor: "#FF6A00", color: "white" }}
                  disabled={loading}
                  className="w-25"
                >
                  {loading ? "Submitting..." : "Submit"}
                </Button>
              </form>
            </div>

            <div className="col-md-6 text-center mt-4 mt-md-0">
              <img
                src="https://images.openai.com/static-rsc-3/WFaCi868ur48THVnPb1FgbZgldoCdIUO6EPJO1ArRvjriFxoEtDzMYSLPfE5O2Y3bWRHr7Vqp7K46jVsDTY_1QzeVOYDLeG_ItY7WiGwIvE?purpose=fullsize&v=1"
                alt="Contact Us"
                className="img-fluid"
                style={{ maxWidth: "500px" }}
              />
            </div>

          </div>
        </div>
      </section>
      <style jsx>{`
  .form-check-input:checked {
    background-color: #fd910d !important;
    border-color: #fd910d !important;
  }
`}</style>




       </>
    
  );
}