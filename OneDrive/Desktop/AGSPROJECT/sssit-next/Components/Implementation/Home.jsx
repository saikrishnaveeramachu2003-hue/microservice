"use client";
import React, { useEffect, useState } from "react";

import Card from "react-bootstrap/Card";
import axios from "axios";
import API from "../../Api";
import Modals from "./Modals";
import { toast } from "react-toastify";
import Link from "next/link";
import Courses from "../Samall/Courses";
import Enquiry from "../Samall/Enquiry";



function Home() {
  const [slides, setSlides] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/slider`)
      .then((res) => setSlides(res.data))
      .catch((err) => toast.error("Error Loading Slides"));

    axios
      .get(`${API}/mycourse`)
      .then((res) => setCourses(res.data))
      .catch((err) => toast.error("Error Loading Courses"));
  }, []);

  const groupCards = (arr, size) => {
    return arr.reduce((acc, _, i) => {
      if (i % size === 0) acc.push(arr.slice(i, i + size));
      return acc;
    }, []);
  };

  const courseChunks = groupCards(courses, 6);

  return (
    <React.Fragment>
     <Modals/>

   
 
    <section
      id="hero-carousel"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
      data-bs-theme="dark"
    
    >
      {/* Carousel Indicators */}
      <div className="carousel-indicators">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            data-bs-target="#hero-carousel"
            data-bs-slide-to={idx}
            className={idx === 0 ? "active" : ""}
            aria-current={idx === 0 ? "true" : undefined}
            aria-label={`Slide ${idx + 1}: ${slide.title || "Hero image"}`}
          ></button>
        ))}
      </div>

      {/* Carousel Slides */}
      <div className="carousel-inner">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`carousel-item ${idx === 0 ? "active" : ""}`}
          >
            <img
              src={`${API}/slider/image/${slide.image}`}
              className="d-block w-100 img-fluid"
              alt={slide.title || "Hero slide image"}
              style={{ objectFit: "cover", maxHeight: "460px" }}
            />
            {(slide.title || slide.description) && (
              <div className="carousel-caption bg-dark bg-opacity-50 rounded p-3">
                {slide.title && <h2 className="fs-4 fs-md-3">{slide.title}</h2>}
                {slide.description && <p className="fs-6">{slide.description}</p>}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Carousel Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#hero-carousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#hero-carousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </section>

     <section className="mnc-section py-3 bg-light ">
  <div className=" overflow-hidden">
    <div className="logo-scroll d-flex align-items-center">
      
      {/* Repeat logos twice for infinite scroll */}
      {[1, 2].map((set) => (
        <div key={set} className="d-flex">
          {[
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095110331.png",
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095585072.png",
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095491707.png",
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095262264.png",
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095643303.png",
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095252569.png",
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095622079.png",
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095560202.png",
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095288391.png",
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095534994.png",
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095506341.png",
            "https://s3.ap-south-1.amazonaws.com/nareshit.images/images/logo_1706095167525.png"
          ].map((src, index) => (
            <img
              key={index + set}
              src={src}
              loading="lazy"
              height="45"
              className="mx-3 img-fluid"
              alt={`Partner company logo ${index + 1}`}
            />
          ))}
        </div>
      ))}

    </div>
  </div>

  <style>{`
    .logo-scroll {
      animation: scroll-left 25s linear infinite;
      width: max-content;
    }

    @keyframes scroll-left {
      0%   { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    /* Smaller logos for mobile */
    @media (max-width: 576px) {
      .logo-scroll img {
        height: 35px !important;
      }
    }

     .info-section p {
    text-align: justify;
    text-justify: inter-word;
  }

   p {
          text-align: justify;
          text-justify: inter-word;
          line-height: 1.8;
        }

    
  `}</style>
</section>


      {/* INFORMATION SECTION */}
<section className="info-section py-5 bg-light mt-2">
  <div
    className="container"
  
  >
   {/* Intro Paragraph */}
<p className="mb-1">
  <strong>AGS Software Solutions</strong> is dedicated to providing 
  high-quality, industry-focused training for students and professionals. 
  Our programs emphasize practical, hands-on learning to help individuals 
  develop strong technical skills and succeed in the fast-evolving IT sector.
</p>

{/* Visionary Paragraph */}
<p className="mb-1 text-justify">
  Led by an experienced IT professional, <strong>AGS Software Solutions</strong>  
   is committed to equipping learners with real-world technical knowledge and 
  industry-ready skills. Our mission is to deliver excellence in software 
  development, professional IT training, and career-oriented education, 
  empowering students to achieve their professional goals.
</p>

   {/* What We Believe */}
<h5 style={{ color: " #fd910d" }} className="mt-4 mb-1"><b>What We Believe?</b></h5>
<p className="mb-1 text-justify">
  At <strong>AGS Software Solutions</strong>, we believe that a strong learning
  process can create powerful and positive transformation in individuals,
  student communities, educational institutions, and organizations.
</p>

<p className="mb-2 text-justify">
  Our courses are designed to meet industry requirements with a flexible
  structure that fits the learner’s available time and budget. 
  <strong> AGS Software Solutions</strong> develops its own training material
  that is competitive with leading resources in the industry. We also provide
  both online and offline training programs to ensure accessibility for all learners.
</p>

<p className="mb-1 text-justify">
  We strive to maintain the highest quality in all our training programs by
  ensuring that our course content is relevant to current industry needs.
  Our trainers are experienced professionals in their respective fields,
  and our teaching methodology focuses on practical learning,
  innovation, and real-time project experience.
</p>

<p className="mb-1 text-justify">
  Under the leadership of <strong>Allam Arun Kumar</strong>, 
  <strong> AGS Software Solutions</strong> aims to deliver high-quality
  software training programs that help students and professionals
  build strong careers in the IT industry.
</p>

{/* Achievements */}
<p className="mb-1 text-justify">
  <strong>AGS Software Solutions</strong> is recognized as a growing
  software training institute known for providing industry-oriented
  courses such as <strong>Java, Python, Full Stack Development, and Web Technologies</strong>.
  Our trainers focus on real-time scenarios, practical learning,
  and industry-aligned curriculum to help students gain the skills
  required for successful careers in the software industry.
</p>

  </div>
</section>


      {/* REASONS */}
      <section className="py-5 bg-white">
        <div className="container">
          <h3 style={{ color: "#fd910d" }} className="mb-4 text-center">
            Why Choose AGS Software Solutions
          </h3>

          <div className="row g-4">
            {[
              {
                title: "Industry-Oriented Training Programs",
                img: "https://www.sssit.info/images/Industry-Led-Training-Programs.jpg",
                desc: "AGS Software Solutions provides industry-oriented training programs designed to bridge the gap between academic knowledge and real-world IT skills required in today's job market.",
              },
              {
                title: "Supportive Learning Environment",
                img: "https://www.sssit.info/images/Positive-Learning-Environment.jpg",
                desc: "We provide a positive and supportive learning environment where students feel motivated, confident, and comfortable while developing their technical skills.",
              },
              {
                title: "Expert Mentor Guidance",
                img: "https://www.sssit.info/images/Mentor-Support.jpg",
                desc: "Under the guidance of experienced trainers and the leadership of Allam Arun Kumar, students receive continuous mentorship, career guidance, and technical support.",
              },
              {
                title: "Latest Technology Updates",
                img: "https://www.sssit.info/images/Web-Research.jpg",
                desc: "Our trainers constantly research the latest technologies and industry trends to ensure students learn updated tools, frameworks, and real-time development practices.",
              },
            ].map((e, i) => (
              <div className="col-12 col-sm-6 col-lg-3" key={i}>
               <Card className="h-100" style={{ boxShadow: "0 6px 18px rgba(13, 110, 253, 0.22)"}}>
                  <Card.Img
                    src={e.img}
                    className="p-3"
                    style={{ height: "150px", objectFit: "contain" }}
                  />
                  <Card.Body>
                    <Card.Title>{e.title}</Card.Title>
                    <Card.Text>{e.desc}</Card.Text>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section
  className="py-1 bg-light mb-3"
  aria-labelledby="results-driven-heading"
>
  <div className="container">
    <div className="row align-items-center">

      <div className="col-lg-6 col-md-6 col-sm-12">
        <header>
          <h5 style={{ color: "#fd910d" }}
            className="mb-1"
          >
            We Are Driven by Our Results
          </h5>
        </header>

       <p className="text-muted" style={{ textAlign: "justify" }}>
  At <strong>AGS Software Solutions</strong>, we believe that success is
  measured by the achievements of our students. Our focus is on delivering
  practical, industry-oriented training that equips learners with the
  skills required to succeed in the competitive IT industry.
</p>

      <p className="text-muted">
  Under the leadership of <strong>Allam Arun Kumar</strong>, we are committed
  to helping students and professionals gain real-time knowledge, develop
  technical expertise, and build successful careers in software development
  and modern technologies.
</p>

        <Link
          href="/about-us"
          className="btn btn-primary btn-lg mt-3"
          aria-label="Learn more about our organization"
        >
          About Us
        </Link>
      </div>

      <div className="col-lg-6 col-md-6 col-sm-12 text-center mt-4 mt-md-0">
        <figure>
          <img
            src="https://www.sssit.info/images/your-image-path.png"
            alt="Professional career success and growth illustration"
            className="img-fluid"
            loading="lazy"
            width="400"
            height="300"
          />
          <figcaption className="visually-hidden">
            Illustration representing professional growth and achievement
          </figcaption>
        </figure>
      </div>

    </div>
  </div>
</section>


      {/* TRAINING METHODOLOGY */}
      <section className="py-5 bg-light mb-3">
        <div className="container">
          <h2 style={{ color: "#f18706e5" }} className="mb-4 text-center text-md-start" >
           Our Training Approach
          </h2>

          <div className="row align-items-center g-4">
            <div className="col-12 col-md-6 text-center" >
              <img
                src="https://www.sssit.info/images/Our-Training-Methodology.jpg"
                className="img-fluid rounded shadow-lg"
                alt="method"
              />
            </div>

            <div className="col-12 col-md-6">
              <ul className="list-group list-group-flush">
                {[
                   "Expert Trainers from the IT Industry",
                   "Hands-on Practical Learning",
                   "Structured Topic-wise Assignments",
                   "Weekly Skill Assessments",
                   "Clean Coding & Optimization Techniques",
                   "Industry-Oriented Course Curriculum",
                ].map((e, i) => (
                  <li key={i} className="list-group-item">
                    <span className=" fw-bold me-2">✓</span>
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Courses/>
      <Enquiry/>
    </React.Fragment>
  );
}

export default Home;