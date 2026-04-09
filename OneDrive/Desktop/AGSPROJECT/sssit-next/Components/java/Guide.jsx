"use client";
import { useState } from "react";

const faqData = [
  {
    title: "1. Who is a Java Full Stack Developer?",
    content:
      "A Java Full Stack Developer is a professional who works on both the front-end (UI/UX) and back-end (server-side logic, databases, APIs, deployment) of web applications, creating complete, functional solutions."
  },
  {
    title: "2. Key Skills Required to Become a Java Full Stack Developer",
    content: (
      <ul>
        <li>HTML, CSS, JavaScript, React or Angular</li>
        <li>Java, Spring Framework, Spring Boot</li>
        <li>Databases: MySQL, Oracle, MongoDB</li>
        <li>Version Control using Git</li>
        <li>REST APIs, Cloud Platforms, and Application Deployment</li>
      </ul>
    ),
  },
  {
    title: "3. Front-End Developer vs Java Full Stack Developer",
    content: (
      <>
        <p>
          <b>Front-End Developer:</b> Focuses solely on the user interface and client-side behavior.
        </p>
        <p>
          <b>Java Full Stack Developer:</b> Manages both the front-end and back-end, including business logic, databases, and deployment.
        </p>
      </>
    ),
  },
  {
    title: "4. Typical Job Roles of a Java Full Stack Developer",
    content: (
      <ul>
        <li>Developing interactive front-end user interfaces</li>
        <li>Creating and managing backend services and APIs</li>
        <li>Handling database design and management</li>
        <li>Deploying and maintaining applications in production</li>
      </ul>
    ),
  },
  {
    title: "5. Tools & Technologies Used by Java Full Stack Developers",
    content: (
      <ul>
        <li>IDEs: VS Code, IntelliJ IDEA</li>
        <li>Frameworks: React, Angular, Spring Boot</li>
        <li>Databases: MySQL, MongoDB, Oracle</li>
        <li>Cloud Platforms: AWS, Azure, Google Cloud</li>
        <li>Containerization & Orchestration: Docker, Kubernetes</li>
      </ul>
    ),
  },
  {
    title: "6. Salary of a Java Full Stack Developer in India",
    content: (
      <ul>
        <li>Entry-Level: ₹3 – ₹6 LPA</li>
        <li>Mid-Level: ₹6 – ₹10 LPA</li>
        <li>Senior-Level: ₹10+ LPA</li>
      </ul>
    ),
  }

];

export default function Guide() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="guide">
      <div className="guide-container">
        <h3>Java Full Stack Developer Career Guide</h3>

        {faqData.map((item, index) => (
          <div key={index} className="faq-item">
            <button
              className={`faq-title ${openIndex === index ? "active" : ""}`}
              onClick={() => toggleItem(index)}
            >
              {item.title}
              <span>{openIndex === index ? "−" : "+"}</span>
            </button>

            <div
              className={`faq-content ${
                openIndex === index ? "show" : ""
              }`}
            >
              {item.content}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .guide {
          padding: 60px 20px;
          background: #fff;
        }

        .guide-container {
          max-width: 900px;
          margin: auto;
        }

        .guide h3 {
          font-size:26px;
          text-align: center;
          color: #fd910d;
          font-weight: 600;
          margin-bottom: 40px;
        }

        .faq-item {
          margin-bottom: 12px;
          border-radius: 8px;
          overflow: hidden;
          border-left: 4px solid #fd910d;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
        }

        .faq-title {
          width: 100%;
          background: #f4f7fa;
          border: none;
          padding: 14px 18px;
          font-size: 14px;
          text-align: left;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: 0.3s;
          font-weight: 500;
        }

        .faq-title.active {
          background: #e3f2fd;
          color: #fd910d;
        }

        .faq-title span {
          font-size: 18px;
          font-weight: bold;
        }

        .faq-content {
          max-height: 0;
          overflow: hidden;
          background: #fff;
          padding: 0 18px;
          font-size: 14px;
          line-height: 1.6;
          transition: max-height 0.3s ease, padding 0.3s ease;
        }

        .faq-content.show {
          max-height: 500px;
          padding: 15px 18px;
        }

        .faq-content ul {
          padding-left: 18px;
        }

        .faq-content li {
          margin-bottom: 6px;
        }

        @media (max-width: 600px) {
          .guide {
            padding: 40px 12px;
          }

          .guide h3 {
            font-size: 18px;
          }

          .faq-title {
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
}