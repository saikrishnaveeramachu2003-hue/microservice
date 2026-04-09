const ToolsCovered = () => {
  return (
    <>
    <div className="tools">
      <div className="container">
        <h3 className="text-center mb-4">
          <b>Tools and Technologies Covered in the Java Full Stack Developer Course</b>
        </h3>

        <div className="row">
         <div className="col-12 col-md-6">
  <div className="accordion" id="leftAccordion">

    <AccordionItem
      parent="leftAccordion"
      id="l1"
      title="Code Editors & IDEs"
      body={
        <ul>
          <li><b>Visual Studio Code (VS Code):</b> A lightweight yet powerful editor with rich extensions, debugging tools, and built-in Git support for modern development.</li>
          <li><b>Sublime Text:</b> A fast and responsive editor ideal for quick coding and efficient text manipulation.</li>
          <li><b>Atom:</b> An open-source and customizable editor widely preferred for its flexibility and developer-friendly features.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="leftAccordion"
      id="l2"
      title="Version Control & Collaboration Tools"
      body={
        <ul>
          <li><b>Git:</b> A distributed version control system used to manage code changes and enable seamless team collaboration.</li>
          <li><b>GitHub / GitLab / Bitbucket:</b> Repository hosting platforms that support version control, team collaboration, and project tracking.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="leftAccordion"
      id="l3"
      title="API Development & Integration Tools"
      body={
        <ul>
          <li><b>Postman:</b> A widely used tool for building, testing, and documenting APIs with an easy-to-use interface.</li>
          <li><b>Swagger / OpenAPI:</b> A standardized framework for designing and documenting REST APIs with interactive and shareable documentation.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="leftAccordion"
      id="l4"
      title="Cloud Platforms & Deployment Tools"
      body={
        <ul>
          <li><b>AWS (Amazon Web Services):</b> A leading cloud platform for deploying and managing scalable applications.</li>
          <li><b>Google Cloud Platform (GCP):</b> Cloud services for building, hosting, and scaling modern applications.</li>
          <li><b>Microsoft Azure:</b> A robust platform for application development, deployment, and enterprise solutions.</li>
          <li><b>Heroku:</b> A PaaS solution for easy deployment and management of web applications.</li>
          <li><b>Docker:</b> Enables containerization for consistent environments across development and production.</li>
          <li><b>Kubernetes:</b> Automates deployment, scaling, and management of containerized applications.</li>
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
          <li><b>Jenkins:</b> An automation server used to build, test, and deploy applications through CI/CD pipelines.</li>
          <li><b>Travis CI:</b> A cloud-based CI tool for automated testing and deployment of projects.</li>
          <li><b>Terraform:</b> An infrastructure-as-code tool for efficiently managing cloud resources.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="rightAccordion"
      id="r2"
      title="Testing & Debugging Tools"
      body={
        <ul>
          <li><b>Jest:</b> A testing framework used for unit and integration testing, especially in React applications.</li>
          <li><b>Mocha:</b> A flexible testing framework for Node.js supporting asynchronous testing.</li>
          <li><b>Chai:</b> An assertion library used to write clear and readable test cases.</li>
          <li><b>Selenium:</b> A tool for automating browser testing of web applications.</li>
          <li><b>Chrome DevTools:</b> Built-in tools for debugging, inspecting, and optimizing web apps.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="rightAccordion"
      id="r3"
      title="Project Management & Collaboration Tools"
      body={
        <ul>
          <li><b>Jira:</b> A tool for tracking tasks, bugs, and project workflows.</li>
          <li><b>Trello:</b> A visual tool for organizing tasks using boards and cards.</li>
          <li><b>Slack:</b> A collaboration platform for team communication and messaging.</li>
        </ul>
      }
    />

    <AccordionItem
      parent="rightAccordion"
      id="r4"
      title="Containerization & Orchestration Tools"
      body={
        <ul>
          <li><b>Docker:</b> Used to containerize applications for consistent deployment environments.</li>
          <li><b>Kubernetes:</b> Manages container deployment, scaling, and operations efficiently.</li>
        </ul>
      }
    />

  </div>
</div>
        </div>
      </div>
    </div>

    <style>
      {`
      .tools{
    background: #f4f7fa;
    padding: 50px 0;
}

.container-fluid {
    width: 100%;
    padding: 20px;
    box-sizing: border-box;
}

.tools h3 {
    font-size: 26px;
    font-weight: 600;
    text-align: center;
    margin-bottom: 30px;
    color: #fd910d;
    line-height: 28px;
    
}

.tools accordion-item{
    margin-top: 10px;
}

.tools .accordion-header {
    margin-bottom: 0;
}

.tools .accordion-item{
    border-left: 2px solid #fd910d;
    overflow: hidden;
}

.accordion-item b{
    font-weight: bolder;
}

.accordion-collapse b{
    color: #fd910d;
}
      `}
    </style>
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

export default ToolsCovered;
