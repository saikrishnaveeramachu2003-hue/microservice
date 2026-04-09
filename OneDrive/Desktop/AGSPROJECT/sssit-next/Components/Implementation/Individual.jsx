"use client";

import Enquiry from "../Samall/Enquiry";



function Individual() {
const courses = [
  {
    title: "PGDCA",
    duration: "12 Months",
    img: "/images/1.webp",
    pdf: "PGDCA.pdf",
    description:
      " The PGDCA is a one-year postgraduate program designed to provide a solid foundation in computer science, emphasizing programming, database management, and software applications. It equips graduates with the technical expertise needed to excel in the IT industry."

  },
  {
    title: "DCA",
    duration: "2 Months",
    img: "/images/2.webp",
    pdf: "DCA.pdf",
    description:
      "The Diploma in Computer Applications is designed to provide essential knowledge in computer fundamentals, programming basics, MS Office tools, and internet usage, making it a strong foundation for entry-level IT careers."
  },
  {
    title: "DOA",
    duration: "3 Months",
    img: "/images/3.webp",
    pdf: "DOA.pdf",
    description:
      " The Diploma in Office Automation equips learners with practical skills in MS Office applications, data handling, and core computer operations to enhance workplace efficiency."
  },
  {
    title: "MS Office",
    duration: "30 Days",
    img: "/images/4.webp",
    pdf: "MS Office.pdf",
    description:
      "- This course equips learners with practical skills in Microsoft Office applications, while enhancing their expertise in advanced Excel techniques for data analysis and reporting."
  },
  {
    title: "Tally Prime",
    duration: "30 Days",
    img: "/images/5tally-prime.webp",
    pdf: "Tally Prime.pdf",
    description:
      " This course offers practical expertise in financial management, taxation, and business operations using Tally Prime, making it ideal for accounting professionals and entrepreneurs."
  },
  {
    title: "UI Technologies",
    duration: "3 Months",
    img: "/images/UI-Technology.webp",
    pdf: "UI Course Content.pdf",
    description:
      " The UI Technologies program provides comprehensive training in front-end development, covering HTML, CSS, Bootstrap, JavaScript, React, and Angular to design and build responsive, user-friendly web interfaces."
  },
  {
    title: "OOPS with C++",
    duration: "30 Days",
    img: "/images/7oopswithc.webp",
    pdf: "C++.pdf",
    description:
      " Focused on industry-relevant skills, the program teaches core OOP concepts using C++ to prepare learners for advanced programming and software development roles."
  },
  {
    title: "C & DS",
    duration: "45 Days",
    img: "/images/8c&ds.webp",
    pdf: "C & DS.pdf",
    description:
      " Learners gain practical knowledge of fundamental data structures and memory concepts, building a strong foundation for advanced programming and computer science studies."
  },
  {
    title: "Core Java",
    duration: "2 Months",
    img: "/images/10core-java.webp",
    pdf: "Core Java.pdf",
    description:
      " This course equips learners with essential Java skills, covering OOP principles, error management, data structures, and concurrent programming for building reliable applications."
  },
  {
    title: "Advanced Java",
    duration: "2 Months",
    img: "/images/10Advanced_java.webp",
    pdf: "Advanced Java.pdf",
    description:
      " The Advanced Java program provides in-depth training in JDBC, Servlets, JSP, Spring, and Hibernate, preparing learners to build scalable enterprise-level applications."
  },
  {
    title: "J2EE",
    duration: "2 Months",
    img: "/images/j2ee-500x500.webp",
    pdf: "J2EE.pdf",
    description:
      " This framework enables developers to build enterprise-grade solutions with integrated support for APIs, web-based services, and secure business transactions."
  },
  {
    title: "Python",
    duration: "2 Months",
    img: "/images/python.webp",
    pdf: "Python.pdf",
    description:
      " Python serves as a universal tool for modern computing, supporting everything from automation scripts to enterprise-level AI and data-driven applications."
  },
  {
    title: "Django",
    duration: "2 Months",
    img: "/images/django.webp",
    pdf: "Django.pdf",
    description:
      " Django is a robust, high-level Python framework designed for rapid development of secure, scalable, and maintainable web applications."
  },
  {
    title: "Data Science with Gen AI",
    duration: "5 Months",
    img: "/images/datascience.webp",
    pdf: "Data Science with Gen AI.pdf",
    description:
      " Focused on practical applications, the course equips students with skills in data-driven decision-making, predictive modeling, and generative AI innovation."
  },
  {
    title: "AWS",
    duration: "2 Months",
    img: "/images/aws.webp",
    pdf: "AWS.pdf",
    description:
      " Focused on industry needs, AWS training covers essential cloud services and infrastructure management to prepare professionals for modern IT environments."
  },
  {
    title: "Power BI",
    duration: "4 Months",
    img: "/images/powerbi.webp",
    pdf: "Power BI.pdf",
    description:
      " This platform empowers professionals to analyze and present business data effectively, combining powerful visualization features with real-time analytics."
  },
  {
    title: "DevOps",
    duration: "2 Months",
    img: "/images/devops.webp",
    pdf: "Devops.pdf",
    description:
      " DevOps enhances productivity and scalability by combining development and operations with automation-driven practices for continuous improvement."
  },
  {
    title: "Testing Tools",
    duration: "3 Months",
    img: "/images/testingtools.webp",
    pdf: "Testing Tools.pdf",
    description:
      " Focused on industry standards, the course equips professionals with skills in both manual and automated testing, preparing them for careers in quality assurance and software engineering."
  },
  {
    title: ".NET with MVC",
    duration: "3 Months",
    img: "/images/dot-net-mvc.webp",
    pdf: "Dotnet MVC.pdf",
    description:
      " This framework empowers developers to design robust web solutions with clear separation of concerns, ensuring flexibility and long-term maintainability."
  },
  {
    title: "Oracle",
    duration: "40 Days",
    img: "/images/oracle.webp",
    pdf: "Oracle.pdf",
    description:
      " This framework empowers developers to design robust web solutions with clear separation of concerns, ensuring flexibility and long-term maintainability."
  },
  {
    title: "SQL Server",
    duration: "40 Days",
    img: "/images/sql-server.webp",
    pdf: "SQL Server.pdf",
    description:
      " SQL Server is a powerful relational database management system designed to handle enterprise-level data storage, processing, and security."
  },
  {
    title: "HTML",
    duration: "20 Days",
    img: "/images/html.webp",
    pdf: "HTML.pdf",
    description:
      " HTML provides the essential framework for building websites, ensuring content is accessible, well-structured, and compatible across platforms."
  },
  {
    title: "CSS",
    duration: "20 Days",
    img: "/images/css.webp",
    pdf: "CSS.pdf",
    description:
      " CSS empowers developers to transform structured HTML into visually appealing, responsive, and user-friendly web experiences."
  },
  {
    title: "Bootstrap",
    duration: "20 Days",
    img: "/images/bootstrap-5.0-illustration.webp",
    pdf: "Bootstrap.pdf",
    description:
      " Bootstrap simplifies UI design by offering ready-to-use styles and tools for building professional, mobile-first web interfaces."
  },
  {
    title: "Java Script",
    duration: "20 Days",
    img: "/images/javascript-illustration.webp",
    pdf: "Java Script.pdf",
    description:
      " JavaScript provides developers with the tools to create interactive interfaces, real-time updates, and dynamic content for modern web solutions."
  },
  {
    title: "JQuery",
    duration: "15 Days",
    img: "/images/jquery.webp",
    pdf: "JQuery.pdf",
    description:
      " jQuery enhances productivity by providing cross-browser compatibility and easy-to-use functions for building interactive web applications."
  },
  {
    title: "React JS",
    duration: "45 Days",
    img: "/images/reactjs.webp",
    pdf: "ReactJS.pdf",
    description:
      "React empowers teams to create dynamic, high-performance interfaces with a modular approach to web design."
  },
  {
    title: "Angular",
    duration: "45 Days",
    img: "/images/angular.webp",
    pdf: "Angular.pdf",
    description:
      " Angular streamlines modern web development with its component-driven architecture, ensuring efficiency, scalability, and long-term maintainability."
  },
  {
    title: "Node JS",
    duration: "20 Days",
    img: "/images/nodejs.webp",
    pdf: "Node JS.pdf",
    description:
      " Node.js empowers organizations to build fast, reliable, and scalable server-side solutions using JavaScript."
  },
  {
    title: "Express JS",
    duration: "20 Days",
    img: "/images/ExpressJS-Library.webp",
    pdf: "Express JS.pdf",
    description:
      " Express.js enables developers to build efficient, maintainable, and high-performance server-side applications with ease."
  },
  {
    title: "Mongo DB",
    duration: "20 Days",
    img: "/images/mongo-db.webp",
    pdf: "MongoDB.pdf",
    description:
      " MongoDB empowers organizations to build scalable applications by combining document-oriented storage with powerful querying and indexing capabilities."
  },
  {
    title: "Spoken English",
    duration: "30 Days",
    img: "/images/spokenenglish.webp",
    pdf: null,
    description:
      " This program focuses on practical language use, helping professionals refine their speaking abilities for interviews, presentations, and workplace interactions."
  }
];
 
   

  return (
    <>
      <section className="courses-section py-5">
        <div className="container">
          <div className="row g-4">
            {courses.map((course, index) => (
              <div key={index} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <div className="course-card">
                 <img src={course.img} alt={course.title} />

                  <div className="card-body">
                    <h5 className="course-title">
                      {course.title}
                    </h5>

                    <p className="course-description">
                      {course.description}
                    </p>

                    <p className="duration">
                      <b>Duration:</b> {course.duration}
                    </p>

                    {course.pdf && (
                      <a
                        href={`/syllabus/${course.pdf}`}
                        download
                        className="syllabus-btn"style={{ backgroundColor: "#fd910d" }}
                      >
                        Download Syllabus
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Enquiry />

      <style jsx>{`
        .course-card {
          height: 100%;
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transition: 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .course-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.15);
        }

        .course-card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .card-body {
          padding: 16px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          flex-grow: 1;
        }

        .course-title {
          font-weight: 600;
          margin-bottom: 10px;
          text-align: center;
        }

        .course-description {
          text-align: justify;
          font-size: 14px;
          color: #555;
          line-height: 1.6;
          margin-bottom: 12px;
        }

        .duration {
          font-size: 14px;
          margin-bottom: 12px;
        }

        .syllabus-btn {
          display: inline-block;
          padding: 8px 12px;
          background: #0d6efd;
          color: #fff;
          border-radius: 6px;
          font-size: 14px;
          text-decoration: none;
          transition: 0.3s;
          text-align: center;
        }

        .syllabus-btn:hover {
          background: #084298;
        }
      `}</style>
    </>
  );
}

export default Individual;