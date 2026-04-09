import { useState } from "react";

function Coursecurriculum8() {
 const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="dm-curriculum">
        <h2>Software Testing Tools Course Curriculum</h2>
        <p className="subtext">
          You will be exposed to the following Software Testing tools & concepts
        </p>

        {/* 1 */}
        <div className="dm-item">
          <div className="dm-header" onClick={() => toggle(0)}>
            <span className="icon">{openIndex === 0 ? "−" : "+"}</span>
            <span className="dm-title">
              Manual Testing – SDLC,Levels,Types,Defect Management,Agile
            </span>
          </div>

          {openIndex === 0 && (
            <div className="dm-body">
              <ul>
               <li>
  <b>Manual Testing</b>
  <ul>
    <li>Introduction to Software Testing</li>
    <li>Software Development Process</li>
    <li>Testing Principles</li>
    <li>Software Development Life Cycle (SDLC)</li>
    <li>Software Testing Life Cycle (STLC)</li>
    <li>Levels of Testing</li>
    <li>Software Testing Methods</li>
    <li>Test Approach</li>
    <li>Test Strategy</li>
    <li>Test Planning</li>
    <li>Test Case Design</li>
    <li>Test Engineer Responsibilities</li>
    <li>Defect Management</li>
    <li>Agile Process Concepts</li>
  </ul>
</li>
              </ul>
            </div>
          )}
        </div>

        {/* 2 */}
        <div className="dm-item">
          <div className="dm-header" onClick={() => toggle(1)}>
            <span className="icon">{openIndex === 1 ? "−" : "+"}</span>
            <span className="dm-title">
              Project-Manual Testing
            </span>
          </div>

          {openIndex === 1 && (
            <div className="dm-body">
              <ul>
               <li>
  <b>Project – Manual Testing</b>
  <ul>
    <li>Introduction to Project</li>
    <li>Test Scenario Preparation</li>
    <li>Test Case Preparation</li>
    <li>Test Data Preparation</li>
  </ul>
</li>
              </ul>
            </div>
          )}
        </div>

        {/* 3 */}
        <div className="dm-item">
          <div className="dm-header" onClick={() => toggle(2)}>
            <span className="icon">{openIndex === 2 ? "−" : "+"}</span>
            <span className="dm-title">
              Core Java- Basics,OOPS,Collections,Exceptions
            </span>
          </div>

          {openIndex === 2 && (
            <div className="dm-body">
              <ul>
                <li>
  <b>Core Java</b>
  <ul>
    <li>Introduction to Java</li>
    <li>Configuring Eclipse</li>
    <li>Data Types and Variables</li>
    <li>Conditional Statements</li>
    <li>Loop Statements</li>
    <li>Classes and Objects</li>
    <li>Encapsulation</li>
    <li>Inheritance</li>
    <li>Polymorphism</li>
    <li>Interface & Abstract Class</li>
    <li>Exception Handling</li>
    <li>Collections</li>
  </ul>
</li>
              </ul>
            </div>
          )}
        </div>

        {/* 4 */}
        <div className="dm-item">
          <div className="dm-header" onClick={() => toggle(3)}>
            <span className="icon">{openIndex === 3 ? "−" : "+"}</span>
            <span className="dm-title">
              Automation- Selenium,WebDriver,TestNG,POI,Automation Life Cycle
            </span>
          </div>

          {openIndex === 3 && (
            <div className="dm-body">
              <ul>
               <li>
  <b>Selenium</b>
  <ul>
    <li>Introduction to Selenium</li>
    <li>Selenium WebDriver</li>
    <li>Locators</li>
    <li>Handling Text Fields, Radio Buttons, Checkboxes, Links & Buttons</li>
    <li>Handling Dropdowns, Alerts & Frames</li>
    <li>Action Class & WebTable Handling</li>
    <li>Taking Screenshots</li>
    <li>Synchronization</li>
    <li>TestNG</li>
    <li>Apache POI</li>
    <li>Automation Life Cycle</li>
  </ul>
</li>
              </ul>
            </div>
          )}
        </div>

        {/* 5 */}
        <div className="dm-item">
          <div className="dm-header" onClick={() => toggle(4)}>
            <span className="icon">{openIndex === 4 ? "−" : "+"}</span>
            <span className="dm-title">
              SQL - Basics,DBMS,RDMS,DDL,DML,TCL,Joins
            </span>
          </div>

          {openIndex === 4 && (
            <div className="dm-body">
              <ul>
                <li>
  <b>SQL</b>
  <ul>
    <li>Introduction to SQL</li>
    <li>Types of SQL Commands</li>
    <li>Database Design and Creation</li>
    <li>Working with Tables</li>
    <li>Data Integrity</li>
    <li>JOINS</li>
  </ul>
</li>
              </ul>
            </div>
          )}
        </div>

        {/* 6 */}
        <div className="dm-item">
          <div className="dm-header" onClick={() => toggle(5)}>
            <span className="icon">{openIndex === 5 ? "−" : "+"}</span>
            <span className="dm-title">
              Project - Automation Project Using Selenium
            </span>
          </div>

          {openIndex === 5 && (
            <div className="dm-body">
              <ul>
              <li>
  <b>Project – Selenium</b>
  <ul>
    <li>Introduction to Automation Testing</li>
    <li>Introduction to Selenium Components</li>
    <li>Creating Automation Environment Setup</li>
    <li>Generating Automation Scripts</li>
    <li>Implementing Automation Framework</li>
  </ul>
</li>
              </ul>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .dm-curriculum {
          padding: 40px 0;
          max-width: 900px;
        }

        .dm-curriculum h2 {
          color: #fd9017;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .subtext {
          color: #555;
          margin-bottom: 25px;
          font-size: 14px;
        }

.dm-item {
  padding: 14px 0;
}


        .dm-header {
          display: flex;
          align-items: center;
          cursor: pointer;
          font-weight: 600;
          color: #000;
        }

        .icon {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 2px solid #fd901d;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 14px;
          font-size: 18px;
          flex-shrink: 0;
        }

        .dm-title {
          font-size: 15px;
        }

        .dm-body {
          margin-left: 40px;
          margin-top: 10px;
          font-size: 14px;
          color: #333;
        }

        .dm-body ul {
          padding-left: 18px;
        }

        .dm-body ul ul {
          margin-top: 6px;
          padding-left: 18px;
        }
      `}</style>
    </>
  );
}

export default Coursecurriculum8;
