import React, { useState } from "react";

function Tools() {
  const [openIndex, setOpenIndex] = useState(0);

  const toolsData = [
    {
      title: "A tool for managing tests",
      desc:
        "In addition to managing automation and manual tests, testing environments, and planning and monitoring manual testing, testing management software is used to quickly track all testing activities and data analysis.",
    },
    {
      title: "A tool for tracking bugs",
      desc:
        "Bug tracking tools help record, manage, and prioritize defects found during software testing to ensure timely resolution.",
    },
    {
      title: "A tool for automated testing",
      desc:
        "Automation testing tools execute test scripts automatically, improving test coverage and reducing manual effort.",
    },
    {
      title: "A tool for performance testing",
      desc:
        "Performance testing tools evaluate application speed, scalability, and stability under different workloads.",
    },
    {
      title: "A tool for cross-browser testing",
      desc:
        "Cross-browser tools ensure applications work consistently across different browsers and devices.",
    },
    {
      title: "A tool for integration testing",
      desc:
        "Integration testing tools verify interactions between integrated modules to detect interface defects.",
    },
    {
      title: "Testing tool for Android and mobile",
      desc:
        "Mobile testing tools validate functionality, usability, and performance of mobile applications.",
    },
    {
      title: "A tool for GUI testing",
      desc:
        "GUI testing tools validate graphical user interface elements like buttons, text fields, and layouts.",
    },
    {
      title: "A tool for security testing",
      desc:
        "Security testing tools identify vulnerabilities, threats, and risks in software applications.",
    },
  ];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <>
  {/* INTRO CONTENT */}
  
<div className="Training">
  <div className="container">
    <div className="row">
      <div className="col-12 text-center">
        <h5>Software Testing Tools: What Are They?</h5>
      </div>
    </div>

    <div className="row">
      <div className="col-12">
        <div className="tools-description">
          <p>
            Software testing tools are crucial for software or application
            development. There are a lot of tools available. While some are
            paid, others are open-source. The primary distinction between
            paid and open-source tools is that the former have fewer features,
            whereas commercial or paid tools have more functionality.
          </p>

          <p>
            Whether the tools are free or expensive, their use will be
            determined by the user's needs. Software testing tools are
            categorized according to the technology utilized, the sort of
            testing, the licensing (commercial or open source), and online
            penetration testing tools.
          </p>

          <p>
            By using test tools, we can reduce the amount of testing that is
            done by hand and improve the performance of our program to
            produce high-quality software. Enroll in SSSIT’s online training
            program for testing tools in KPHB.
          </p>

          <p>
            <b>The following categories apply to the software testing tools:</b>
          </p>

          <ul className="tools-list">
            <li>A tool for managing tests</li>
            <li>A tool for tracking bugs</li>
            <li>A tool for automated testing</li>
            <li>Tool for performance testing</li>
            <li>Tool for cross-browser testing</li>
            <li>Tool for integration testing</li>
            <li>A tool for unit testing</li>
            <li>Testing tool for Android and mobile</li>
            <li>Tool for GUI testing</li>
            <li>Tool for security testing</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</div>


      {/* ACCORDION SECTION */}
      <div>
      <div className="tools-accordion">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-4">
              <h5>Tools for Software Testing</h5>
            </div>
          </div>

          <div className="row">
            {/* LEFT COLUMN */}
            <div className="col-md-6">
              {toolsData.slice(0, 5).map((item, index) => (
                <div
                  key={index}
                  className={`accordion-card ${
                    openIndex === index ? "active" : ""
                  }`}
                  onClick={() => toggle(index)}
                >
                  <div className="accordion-title">
                    {item.title}
                    <span>{openIndex === index ? "▲" : "▼"}</span>
                  </div>
                  {openIndex === index && (
                    <div className="accordion-body">{item.desc}</div>
                  )}
                </div>
              ))}
            </div>

            {/* RIGHT COLUMN */}
            <div className="col-md-6">
              {toolsData.slice(5).map((item, index) => {
                const actualIndex = index + 5;
                return (
                  <div
                    key={actualIndex}
                    className={`accordion-card ${
                      openIndex === actualIndex ? "active" : ""
                    }`}
                    onClick={() => toggle(actualIndex)}
                  >
                    <div className="accordion-title">
                      {item.title}
                      <span>{openIndex === actualIndex ? "▲" : "▼"}</span>
                    </div>
                    {openIndex === actualIndex && (
                      <div className="accordion-body">{item.desc}</div>
                    )}
                  </div>
                
                );
              })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .tools-accordion {
          background: rgb(248, 249, 250);
          padding: 60px 0;
        }

        .tools-accordion h5 {
          font-weight:600;
          color: #fd901d;
          font-size:26px;
        }

        .accordion-card {
          background: #fff;
          border: 1px solid #e0e0e0;
          border-radius: 6px;
          margin-bottom: 15px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .accordion-card.active {
          border-left: 4px solid #fd901d;
          background: #eaf2ff;
        }

        .accordion-title {
          padding: 15px 20px;
          font-weight: 600;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
.accordion-body {
  padding: 15px 20px;
  font-size: 14px;
  border-top: 1px solid #ddd;
  color: #ffffff;   /* TEXT COLOR → WHITE */
}

          .tools-description {
  max-width: 75%;
  margin: 0 auto;
  text-align: left;
}

.tools-description p {
  margin-bottom: 15px;
}

.tools-list {
  margin-top: 15px;
  padding-left: 20px;
}

.tools-list li {
  margin-bottom: 6px;
}

      `}</style>
    </>
  );
}

export default Tools;
