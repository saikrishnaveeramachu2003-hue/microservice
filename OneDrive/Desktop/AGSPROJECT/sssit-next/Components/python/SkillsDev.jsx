const SkillsDev = () => {
  return (
    <>
    <div className="skilldev">
     <div className="container">
  <div className="row">
    <div className="col-12 text-center">
      <h3>
        <b>Comprehensive Skill Set for Full Stack Development</b>
      </h3>
    </div>
  </div>

  <div className="row">
    {/* Front-End Development Expertise */}
    <div className="col-12 col-sm-6 mt-3">
      <h4>Front-End Development Expertise</h4>
      <ul className="skills-python">
        <li>Build modern interfaces with HTML, CSS, and JavaScript</li>
        <li>Work with frameworks like React, Angular, and Vue.js</li>
        <li>Apply responsive design and mobile-first principles</li>
      </ul>
    </div>

    {/* Cloud & Deployment Proficiency */}
    <div className="col-12 col-sm-6 mt-3">
      <h4>Cloud & Deployment Proficiency</h4>
      <ul className="skills-python">
        <li>Deploy scalable apps on AWS, Azure, and Google Cloud</li>
        <li>Use Docker for containerization and Kubernetes for orchestration</li>
      </ul>
    </div>

    {/* Project Development & Collaboration */}
    <div className="col-12 col-sm-6 mt-3">
      <h4>Project Development & Collaboration</h4>
      <ul className="skills-python">
        <li>Manage projects with Agile tools like Jira, Trello, or Asana</li>
        <li>Collaborate effectively using GitHub/GitLab for version control</li>
      </ul>
    </div>

    {/* Coding Standards & Best Practices */}
    <div className="col-12 col-sm-6 mt-3">
      <h4>Coding Standards & Best Practices</h4>
      <ul className="skills-python">
        <li>Write clean, reusable code following Python PEP 8 guidelines</li>
        <li>Implement design patterns for scalable architecture</li>
      </ul>
    </div>

    {/* Back-End Development Skills */}
    <div className="col-12 col-sm-6 mt-3">
      <h4>Back-End Development Skills</h4>
      <ul className="skills-python">
        <li>Create server-side applications with Django and Flask</li>
        <li>Work with SQL (MySQL, PostgreSQL) and NoSQL (MongoDB) databases</li>
      </ul>
    </div>

    {/* DevOps & Automation Practices */}
    <div className="col-12 col-sm-6 mt-3">
      <h4>DevOps & Automation Practices</h4>
      <ul className="skills-python">
        <li>Automate testing, builds, and deployments</li>
        <li>Set up CI/CD pipelines using Jenkins, GitHub Actions, and CircleCI</li>
        <li>Manage infrastructure with Ansible and Terraform</li>
      </ul>
    </div>

    {/* Professional & Soft Skills */}
    <div className="col-12 col-sm-6 mt-3">
      <h4>Professional & Soft Skills</h4>
      <ul className="skills-python">
        <li>Enhance time management and organizational abilities</li>
        <li>Improve communication and stakeholder engagement</li>
        <li>Strengthen collaboration and teamwork in projects</li>
      </ul>
    </div>

    {/* Security & Performance Optimization */}
    <div className="col-12 col-sm-6 mt-3">
      <h4>Security & Performance Optimization</h4>
      <ul className="skills-python">
        <li>Protect applications against threats like SQL injection and XSS</li>
        <li>Optimize performance and scalability for enterprise solutions</li>
      </ul>
    </div>
  </div>
</div>
    </div>

    <style>
      {`
      .skilldev{
    background: #fff;
    padding: 50px 0;
}

.skilldev .container-fluid {
    width: 100%;
    padding: 20px;
    box-sizing: border-box;
}

.skilldev h3 {
    font-size: 26px;
    font-weight:600;
    text-align: center;
    margin-bottom: 30px;
    color: #FD901d;
    line-height: 28px;
}

.skilldev .mt-3 {
    margin-top: 1rem
}

@media (min-width: 576px) {
    .skilldev .col-sm-6 {
        flex: 0 0 auto;
        width: 50%;
    }
}

.skilldev h4{
    font-size: 12pt;
    font-weight: bolder;
}

.skills-python{
    border-left: 2px solid black;
    margin-left: 4px;
    border-top-left-radius: 20px;
    border-bottom-left-radius: 20px;
}

.skills-python li, p {
    text-align: justify;
}
      `}
    </style>
    </>
  );
};

export default SkillsDev;