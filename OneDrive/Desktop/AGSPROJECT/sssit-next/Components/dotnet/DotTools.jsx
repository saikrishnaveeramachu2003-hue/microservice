"use client";

const DotTools = () => {
  return (
    <>
      <div className="tools">
        <div className="container">
          <h3 className="text-center mb-4">
            <b>Tools Covered in DotNet Full Stack Developer Course</b>
          </h3>

          <div className="row">
            {/* LEFT COLUMN */}
            <div className="col-12 col-md-6">
              <div className="accordion" id="leftAccordion">

                <AccordionItem
                  parent="leftAccordion"
                  id="l1"
                  title="Code Editors & IDEs"
                  body={
                    <ul>
                      <li><b>Visual Studio Code (VS Code):</b> A lightweight and powerful editor with excellent support for debugging, extensions, and version control.</li>
                      <li><b>Sublime Text:</b> A fast and efficient editor ideal for quick coding and development tasks.</li>
                      <li><b>Atom:</b> An open-source and customizable editor widely used by developers.</li>
                    </ul>
                  }
                />

                <AccordionItem
                  parent="leftAccordion"
                  id="l2"
                  title="Version Control & Collaboration Tools"
                  body={
                    <ul>
                      <li><b>Git:</b> A distributed version control system used to track changes and manage code efficiently.</li>
                      <li><b>GitHub / GitLab / Bitbucket:</b> Platforms for hosting repositories, collaboration, and project management.</li>
                    </ul>
                  }
                />

                <AccordionItem
                  parent="leftAccordion"
                  id="l3"
                  title="API Development & Integration Tools"
                  body={
                    <ul>
                      <li><b>Postman:</b> A widely used tool for testing, designing, and managing APIs.</li>
                      <li><b>Swagger / OpenAPI:</b> Frameworks for documenting and building RESTful APIs efficiently.</li>
                    </ul>
                  }
                />

                <AccordionItem
                  parent="leftAccordion"
                  id="l4"
                  title="Cloud & Deployment Platforms"
                  body={
                    <ul>
                      <li><b>AWS (Amazon Web Services):</b> A leading cloud platform for hosting and scaling applications.</li>
                      <li><b>Google Cloud Platform (GCP):</b> Cloud services for building and deploying applications.</li>
                      <li><b>Microsoft Azure:</b> Enterprise-level cloud platform for development and deployment.</li>
                      <li><b>Heroku:</b> A Platform-as-a-Service (PaaS) for easy deployment.</li>
                      <li><b>Docker:</b> Used to containerize applications for consistent environments.</li>
                      <li><b>Kubernetes:</b> Manages scaling and orchestration of containerized applications.</li>
                    </ul>
                  }
                />

              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="col-12 col-md-6">
              <div className="accordion" id="rightAccordion">

                <AccordionItem
                  parent="rightAccordion"
                  id="r1"
                  title="DevOps & Automation Tools"
                  body={
                    <ul>
                      <li><b>Jenkins:</b> Automation server used for CI/CD pipelines.</li>
                      <li><b>Travis CI:</b> Cloud-based tool for building and testing projects.</li>
                      <li><b>Terraform:</b> Infrastructure-as-code tool for managing cloud resources.</li>
                    </ul>
                  }
                />

                <AccordionItem
                  parent="rightAccordion"
                  id="r2"
                  title="Testing & Debugging Tools"
                  body={
                    <ul>
                      <li><b>Jest:</b> Popular framework for testing JavaScript applications.</li>
                      <li><b>Mocha:</b> Flexible testing framework for Node.js.</li>
                      <li><b>Chai:</b> Assertion library for writing clear test cases.</li>
                      <li><b>Selenium:</b> Tool for automating browser testing.</li>
                      <li><b>Chrome DevTools:</b> Built-in tools for debugging and optimization.</li>
                    </ul>
                  }
                />

                <AccordionItem
                  parent="rightAccordion"
                  id="r3"
                  title="Project Management & Collaboration Tools"
                  body={
                    <ul>
                      <li><b>Jira:</b> Used for tracking tasks, bugs, and workflows.</li>
                      <li><b>Trello:</b> Visual tool for organizing tasks using boards.</li>
                      <li><b>Slack:</b> Communication platform for team collaboration.</li>
                    </ul>
                  }
                />

                <AccordionItem
                  parent="rightAccordion"
                  id="r4"
                  title="Containerization & Orchestration"
                  body={
                    <ul>
                      <li><b>Docker:</b> Packages applications into containers for consistency.</li>
                      <li><b>Kubernetes:</b> Handles deployment, scaling, and management of containers.</li>
                    </ul>
                  }
                />

              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .tools {
          background: #f4f7fa;
          padding: 50px 0;
        }

        .tools h3 {
          font-size: 26px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 30px;
          color: #fd910d;
          line-height: 32px;
        }

        .tools .accordion-item {
          border-left: 2px solid #fd910d;
          margin-bottom: 10px;
        }

        .accordion-item b {
          font-weight: 600;
        }

        .accordion-collapse b {
          color: #fd910d;
        }

        @media (max-width: 768px) {
          .tools h3 {
            font-size: 18px;
          }
        }
      `}</style>
    </>
  );
};

const AccordionItem = ({ parent, id, title, body }) => (
  <div className="accordion-item mb-2">
    <h2 className="accordion-header">
      <button
        className="accordion-button collapsed"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target={`#${id}`}
      >
        <b>{title}</b>
      </button>
    </h2>

    <div
      id={id}
      className="accordion-collapse collapse"
      data-bs-parent={`#${parent}`}
    >
      <div className="accordion-body">{body}</div>
    </div>
  </div>
);

export default DotTools;