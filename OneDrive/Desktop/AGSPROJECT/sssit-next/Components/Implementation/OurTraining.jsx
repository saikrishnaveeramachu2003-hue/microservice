"use client";
import React from "react";
import Link from "next/link";

export default function OurTraining() {
  return (
    <div className="container my-5" style={{ marginTop: "170px" }}>
      
      <h2 className="text-center mb-3">
        Our <span className="text-primary">Training</span> Services
      </h2>

      <p className="text-center text-muted mb-5">
        From Basic to Advanced... <br />
        We Offer Classroom, Online, Weekend, and Corporate Training on a Wide Range of Software Courses.
      </p>

      <div className="row g-4">

        {/* CARD 1 */}
        <div className="col-md-6 col-lg-3">
          <div className="card h-100 position-relative">
            <Link href="/allcourses">
              <img
                src="https://s3.ap-south-1.amazonaws.com/nareshit.images/images/image_1706336807195.jpeg"
                className="card-img-top"
                alt="Placement Registration"
              />
            </Link>
            <span className="badge bg-warning text-dark position-absolute"
              style={{ top: "10px", left: "10px" }}>
              Placement Registration
            </span>
            <div className="card-body">
              <h5 className="card-title">
                Navigating Placement-Oriented IT Courses
              </h5>
              <p className="card-text">
                Embarking on a journey towards a.....
              </p>
              <Link href="/placement-registration" className="text-primary">
                View more →
              </Link>
            </div>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="col-md-6 col-lg-3">
          <div className="card h-100 position-relative">
            <Link href="/allcourses">
              <img
                src="https://s3.ap-south-1.amazonaws.com/nareshit.images/Untitled%20design%20(2).png"
                className="card-img-top"
                alt="Job Assistance"
              />
            </Link>
            <span className="badge bg-warning text-dark position-absolute"
              style={{ top: "10px", left: "10px" }}>
              Job Assistance
            </span>
            <div className="card-body">
              <p className="card-text">
                Here at NareshIT, our commitment to the success of your career begins beyond your training.
              </p>
              <Link href="/ob-assistance" className="text-primary">
                View more →
              </Link>
            </div>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="col-md-6 col-lg-3">
          <div className="card h-100 position-relative">
            <Link href="/Realtime">
              <img
                src="https://s3.ap-south-1.amazonaws.com/nareshit.images/images/image_1706336260793.jpg"
                className="card-img-top"
                alt="Real Time Projects"
              />
            </Link>
            <span className="badge bg-warning text-dark position-absolute"
              style={{ top: "10px", left: "10px" }}>
              Real-Time Projects
            </span>
            <div className="card-body">
              <h5 className="card-title">
                Learn by Doing: Real-World Projects
              </h5>
              <Link href="/Realtime" className="text-primary">
                View more →
              </Link>
            </div>
          </div>
        </div>

        {/* CARD 4 */}
        <div className="col-md-6 col-lg-3">
          <div className="card h-100 position-relative">
            <Link href="/allcourses">
              <img
                src="https://s3.ap-south-1.amazonaws.com/nareshit.images/image_1706335329390.jpg"
                className="card-img-top"
                alt="Internship Program"
              />
            </Link>
            <span className="badge bg-warning text-dark position-absolute"
              style={{ top: "10px", left: "10px" }}>
              Internship Program
            </span>
            <div className="card-body">
              <h5 className="card-title">
                Training & Project Based INTERNSHIP Program
              </h5>
              <Link href="/allcourses" className="text-primary">
                View more →
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* SECOND ROW */}
      <div className="row g-4 mt-5">

        {/* Workshops */}
        <div className="col-md-6 col-lg-3">
          <div className="card h-100 position-relative">
            <Link href="/workshop">
              <img
                src="https://s3.ap-south-1.amazonaws.com/nareshit.images/images/image_1706335756779.jpg"
                className="card-img-top"
                alt="Workshops"
              />
            </Link>
            <span className="badge bg-warning text-dark position-absolute"
              style={{ top: "10px", left: "10px" }}>
              Workshops
            </span>
            <div className="card-body">
              <Link href="/workshop" className="text-primary">
                View more →
              </Link>
            </div>
          </div>
        </div>

        {/* Weekend */}
        <div className="col-md-6 col-lg-3">
          <div className="card h-100 position-relative">
            <Link href="/weekend-training">
              <img
                src="https://s3.ap-south-1.amazonaws.com/nareshit.images/images/image_1706336807195.jpeg"
                className="card-img-top"
                alt="Weekend Training"
              />
            </Link>
            <span className="badge bg-warning text-dark position-absolute"
              style={{ top: "10px", left: "10px" }}>
              Weekend Training
            </span>
            <div className="card-body">
              <Link href="/weekend-training" className="text-primary">
                View more →
              </Link>
            </div>
          </div>
        </div>

        {/* Corporate */}
        <div className="col-md-6 col-lg-3">
          <div className="card h-100 position-relative">
            <Link href="/corporate-training">
              <img
                src="https://s3.ap-south-1.amazonaws.com/nareshit.images/images/image_1706335756779.jpg"
                className="card-img-top"
                alt="Corporate Training"
              />
            </Link>
            <span className="badge bg-warning text-dark position-absolute"
              style={{ top: "10px", left: "10px" }}>
              Corporate Training
            </span>
            <div className="card-body">
              <Link href="/corporate-training" className="text-primary">
                View more →
              </Link>
            </div>
          </div>
        </div>

        {/* Online */}
        <div className="col-md-6 col-lg-3">
          <div className="card h-100 position-relative">
            <Link href="/online">
              <img
                src="https://s3.ap-south-1.amazonaws.com/nareshit.images/images/image_1706334146134.jpg"
                className="card-img-top"
                alt="Online Training"
              />
            </Link>
            <span className="badge bg-warning text-dark position-absolute"
              style={{ top: "10px", left: "10px" }}>
              Online Training
            </span>
            <div className="card-body">
              <Link href="/online" className="text-primary">
                View more →
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* THIRD ROW */}
      <div className="row g-4 mt-5">

        {/* Classroom */}
        <div className="col-md-6 col-lg-3">
          <div className="card h-100 position-relative">
            <Link href="/classroom">
              <img
                src="https://s3.ap-south-1.amazonaws.com/nareshit.images/images/image_1706344567210.jpg"
                className="card-img-top"
                alt="Classroom Training"
              />
            </Link>
            <span className="badge bg-warning text-dark position-absolute"
              style={{ top: "10px", left: "10px" }}>
              Classroom Training
            </span>
            <div className="card-body">
              <h5 className="card-title">
                Empowering Learning in a Conducive Environment
              </h5>
              <p className="card-text">
                Explore the enriching world of classroom....
              </p>
              <Link href="/classroom" className="text-primary">
                View more →
              </Link>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}