"use client";

import Link from "next/link";
import { FaLaptopCode, FaJava, FaPython, FaRobot, FaAngular, FaBullhorn } from "react-icons/fa";

const coursesData = [
  {
    title: ".NET Full Stack",
    link: "/dotnet-fullstack-training",
    icon: <FaLaptopCode />,
    description:
      "Learn .NET Full Stack development including C#, ASP.NET Core, Web APIs and frontend technologies with practical project experience."
  },
  {
    title: "Java Full Stack",
    link: "/java-fullstack-training",
    icon: <FaJava />,
    description:
      "Master Java Full Stack development using Java, Spring Boot, REST APIs, and modern frontend frameworks through real-time projects."
  },
  {
    title: "Python Full Stack",
    link: "/python-fullstack-training",
    icon: <FaPython />,
    description:
      "Build dynamic web applications using Python, Django, Flask, and modern UI technologies with hands-on coding practice."
  },
  {
    title: "Data Science with Gen AI",
    link: "/data-science-genai-training",
    icon: <FaRobot />,
    description:
      "Explore data science, machine learning, and generative AI technologies to develop intelligent and data-driven applications."
  },
  {
    title: "UI Full Stack – Angular",
    link: "/angular-fullstack-training",
    icon: <FaAngular />,
    description:
      "Create responsive web applications using Angular, TypeScript, APIs, and modern UI development techniques."
  },
  {
    title: "Digital Marketing",
    link: "/digital-marketing-training",
    icon: <FaBullhorn />,
    description:
      "Learn SEO, social media marketing, Google Ads, and analytics to build strong digital marketing strategies."
  }
];

export default function Courses() {
  return (
    <section className="py-5 bg-light" aria-labelledby="our-trainings-heading">
      <div className="container">

        <header className="mb-4">
          <h2 id="our-trainings-heading" className="fw-bold" style={{ color: "#FF6A00" }}>
            Our Trainings
          </h2>
        </header>

        <div className="row g-4">
          {coursesData.map((course, idx) => (
            <div key={idx} className="col-lg-4 col-md-6 col-sm-12">

              <article className="card h-100 shadow-sm border-0">

                <Link
                  href={course.link}
                  className="text-decoration-none text-dark h-100"
                  aria-label={course.title}
                >

                  <div className="card-body text-center">

                    <div style={{ fontSize: "60px", color: "#06ba099b" }} className="mb-3">
                      {course.icon}
                    </div>

                    <h3 className="h5 fw-semibold" style={{ color: "#d87025" }}>
                      {course.title}
                    </h3>

                    <p className="text-muted" style={{ textAlign: "justify" }}>
                      {course.description}
                    </p>

                  </div>

                </Link>

              </article>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}