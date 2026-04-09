"use client";

const PythonToolsCovered = () => {
  return (
    <>
      <div className="tools">
        <div className="container">
          <h3 className="text-center mb-4">
            Tools Covered in Python Full Stack Developer Course
          </h3>

          <div className="row g-4">
            {/* LEFT COLUMN */}
           <div className="col-12 col-lg-6">
  <div className="accordion" id="leftAccordion">

    <AccordionItem
      parent="leftAccordion"
      id="l1"
      title="IDEs & Code Editors"
      body={
        <ul>
          <li><b>VS Code:</b> Lightweight yet powerful editor with debugging, extensions, and Git integration.</li>
          <li><b>Sublime Text:</b> Fast, efficient, and customizable code editor.</li>
          <li><b>Atom:</b> Open-source editor with strong community support and flexibility.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="leftAccordion"
      id="l2"
      title="Collaboration & Version Control"
      body={
        <ul>
          <li><b>Git:</b> Distributed version control system for tracking changes.</li>
          <li><b>GitHub / GitLab / Bitbucket:</b> Platforms for hosting, collaboration, and CI/CD integration.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="leftAccordion"
      id="l3"
      title="API Development & Testing"
      body={
        <ul>
          <li><b>Postman:</b> Comprehensive tool for API testing, automation, and documentation.</li>
          <li><b>Swagger / OpenAPI:</b> Frameworks for designing and documenting REST APIs.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="leftAccordion"
      id="l4"
      title="Cloud & Deployment Tools"
      body={
        <ul>
          <li><b>AWS:</b> Scalable cloud services for hosting and deployment.</li>
          <li><b>Google Cloud:</b> Cloud platform for application development and data solutions.</li>
          <li><b>Microsoft Azure:</b> Enterprise-ready cloud services for deployment and integration.</li>
          <li><b>Docker:</b> Containerization tool for consistent environments.</li>
          <li><b>Kubernetes:</b> Orchestration platform for managing containers at scale.</li>
        </ul>
      }
    />

  </div>
</div>

            {/* RIGHT COLUMN */}
            <div className="col-12 col-lg-6">
  <div className="accordion" id="rightAccordion">

    <AccordionItem
      parent="rightAccordion"
      id="r1"
      title="DevOps & Automation"
      body={
        <ul>
          <li><b>Jenkins:</b> Automation server for building CI/CD pipelines.</li>
          <li><b>Travis CI:</b> Continuous integration tool for automated testing and deployment.</li>
          <li><b>Terraform:</b> Infrastructure as Code tool for provisioning and managing cloud resources.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="rightAccordion"
      id="r2"
      title="Testing & Debugging"
      body={
        <ul>
          <li><b>PyTest:</b> Framework for writing and running Python tests.</li>
          <li><b>Unittest:</b> Built-in Python testing library for unit tests.</li>
          <li><b>Selenium:</b> Tool for automated browser testing.</li>
          <li><b>Chrome DevTools:</b> Debugging and performance analysis tools built into Chrome.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="rightAccordion"
      id="r3"
      title="Project Management Tools"
      body={
        <ul>
          <li><b>Jira:</b> Agile project management and issue tracking software.</li>
          <li><b>Trello:</b> Visual project management tool using boards and cards.</li>
          <li><b>Slack:</b> Team communication and collaboration platform.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="rightAccordion"
      id="r4"
      title="Containerization Tools"
      body={
        <ul>
          <li><b>Docker:</b> Platform for containerizing applications to ensure consistency across environments.</li>
          <li><b>Kubernetes:</b> Orchestration system for managing containers at scale.</li>
        </ul>
      }
    />

  </div>
</div>
          </div>
        </div>
      </div>

      <style>{`
        .tools {
          background: #f4f7fa;
          padding: 60px 0;
        }

        .tools h3 {
          font-size: 26px;
          font-weight:600;
          color: #FD901d;
        }

        .accordion-item {
          border-left: 3px solid #FD901d;
          border-radius: 6px;
          overflow: hidden;
        }

        .accordion-button {
          font-weight: 500;
        }

        .accordion-button:not(.collapsed) {
          background-color: #e9f2ff;
          color: #FD901d;
          box-shadow: none;
        }

        .accordion-body {
          font-size: 14px;
          line-height: 22px;
        }

        @media (max-width: 768px) {
          .tools h3 {
            font-size: 26px;
          }
        }
      `}</style>
    </>
  );
};

const AccordionItem = ({ parent, id, title, body }) => (
  <div className="accordion-item mb-3">
    <h2 className="accordion-header">
      <button
        className="accordion-button collapsed"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target={`#${id}`}
        aria-expanded="false"
      >
        {title}
      </button>
    </h2>

    <div
      id={id}
      className="accordion-collapse collapse"
      data-bs-parent={`#${parent}`}
    >
      <div className="accordion-body">
        {body}
      </div>
    </div>
  </div>
);

export default PythonToolsCovered;