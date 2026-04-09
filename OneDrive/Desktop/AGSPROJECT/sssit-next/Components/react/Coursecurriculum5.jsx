import { useState } from "react";

function Coursecurriculum5() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="dm-curriculum">
        <p className="subtext" style={{color:"#f49026"}}>
          You will be exposed to the following React training content
        </p>

        {/* 1 */}
        <div className="dm-item">
          <div className="dm-header" onClick={() => toggle(0)}>
            <span className="icon">{openIndex === 0 ? "−" : "+"}</span>
            <span className="dm-title">
              Designing – HTML, CSS & Bootstrap
            </span>
          </div>

          {openIndex === 0 && (
            <div className="dm-body">
              <ul>
                <li><b>HTML</b>
                  <ul>
                    <li>HTML Basics & Document Structure</li>
                    <li>Elements, Attributes, Forms, Tables</li>
                    <li>HTML5 Semantic Elements</li>
                    <li>Media, Canvas, SVG, APIs</li>
                  </ul>
                </li>

                <li><b>CSS</b>
                  <ul>
                    <li>Box Model, Selectors, Flexbox, Grid</li>
                    <li>Responsive Design & Media Queries</li>
                    <li>Animations & Transitions</li>
                  </ul>
                </li>

                <li><b>Bootstrap</b>
                  <ul>
                    <li>Grid System & Layouts</li>
                    <li>Components & Utilities</li>
                    <li>Customization & Icons</li>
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
              Functional – JavaScript (ES5 & ES6)
            </span>
          </div>

          {openIndex === 1 && (
            <div className="dm-body">
              <ul>
                <li>JavaScript Basics & ECMA Standards</li>
                <li>Functions, Arrow Functions, Hoisting</li>
                <li>Arrays, Objects, Closures</li>
                <li>DOM Manipulation & Events</li>
                <li>Promises, Async/Await</li>
                <li>Browser APIs & Web Storage</li>
              </ul>
            </div>
          )}
        </div>

        {/* 3 */}
        <div className="dm-item">
          <div className="dm-header" onClick={() => toggle(2)}>
            <span className="icon">{openIndex === 2 ? "−" : "+"}</span>
            <span className="dm-title">
              TypeScript – Basics, OOPS, Modules
            </span>
          </div>

          {openIndex === 2 && (
            <div className="dm-body">
              <ul>
                <li>TypeScript Introduction</li>
                <li>Types, Interfaces, Classes</li>
                <li>Inheritance & Generics</li>
                <li>Modules & Namespaces</li>
              </ul>
            </div>
          )}
        </div>

        {/* 4 */}
        <div className="dm-item">
          <div className="dm-header" onClick={() => toggle(3)}>
            <span className="icon">{openIndex === 3 ? "−" : "+"}</span>
            <span className="dm-title">
              React – Components, Routing, Hooks
            </span>
          </div>

          {openIndex === 3 && (
            <div className="dm-body">
              <ul>
                <li>React Basics & SPA</li>
                <li>Components, Props & State</li>
                <li>Forms & Controlled Components</li>
                <li>React Router & Navigation</li>
                <li>Hooks: useState, useEffect, useContext</li>
                <li>Reusable Components & Best Practices</li>
              </ul>
            </div>
          )}
        </div>

        {/* 5 */}
        <div className="dm-item">
          <div className="dm-header" onClick={() => toggle(4)}>
            <span className="icon">{openIndex === 4 ? "−" : "+"}</span>
            <span className="dm-title">
              Code Collaboration – Git & GitHub
            </span>
          </div>

          {openIndex === 4 && (
            <div className="dm-body">
              <ul>
                <li>Version Control Basics</li>
                <li>Git Commands: Clone, Commit, Push, Pull</li>
                <li>Branching & Merging</li>
                <li>Working with GitHub</li>
              </ul>
            </div>
          )}
        </div>

        {/* 6 */}
        <div className="dm-item">
          <div className="dm-header" onClick={() => toggle(5)}>
            <span className="icon">{openIndex === 5 ? "−" : "+"}</span>
            <span className="dm-title">
              Project – Live Frontend Project
            </span>
          </div>

          {openIndex === 5 && (
            <div className="dm-body">
              <ul>
                <li>React Frontend Application</li>
                <li>API Integration</li>
                <li>Git Version Control</li>
                <li>Real-Time Deployment</li>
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
          color: #FD901d;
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
          border: 2px solid #FD901d;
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

export default Coursecurriculum5;
