const SkillsDeveloped = () => {
  return (
    <>
    <div className="skilldev">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
           <h3>
  <b>Skills You Will Gain from the Java Full Stack Developer Course</b>
</h3>
          </div>
        </div>

        <div className="row">
          {/* Front-End Development Skills */}
          <div className="col-12 col-sm-6 mt-3">
           <h4>Front-End Development Skills</h4>
<ul className="skills-java">
  <li>Strong foundation in core web technologies: HTML, CSS, and JavaScript</li>
  <li>Experience working with modern front-end frameworks such as React and Angular</li>
  <li>Ability to build responsive and mobile-friendly user interfaces</li>
</ul>
          </div>

          {/* Back-End Development Skills */}
          <div className="col-12 col-sm-6 mt-3">
           <h4>Back-End Development Skills</h4>
<ul className="skills-java">
  <li>Develop server-side applications using Java</li>
  <li>Gain knowledge of database management systems such as MySQL and Oracle</li>
  <li>Create and integrate RESTful APIs for application communication</li>
  <li>Implement secure user authentication and authorization mechanisms</li>
</ul>
          </div>

          {/* Cloud Computing & Deployment */}
          <div className="col-12 col-sm-6 mt-3">
           <h4>Cloud Computing & Deployment</h4>
<ul className="skills-java">
  <li>Deploy applications on popular cloud platforms such as AWS, Google Cloud, and Microsoft Azure</li>
  <li>Gain knowledge of containerization technologies like Docker and Kubernetes</li>
  <li>Learn how to scale and manage applications using modern cloud-based tools</li>
</ul>
          </div>

         {/* DevOps Practices */}
<div className="col-12 col-sm-6 mt-3">
  <h4>DevOps Practices</h4>
  <ul className="skills-java">
    <li>Understand automated deployment and testing workflows</li>
    <li>Work with CI/CD pipelines using tools like Jenkins</li>
    <li>Learn infrastructure automation and system management concepts</li>
  </ul>
</div>

{/* Project Development Skills */}
<div className="col-12 col-sm-6 mt-3">
  <h4>Project Development Skills</h4>
  <ul className="skills-java">
    <li>Collaborate in Agile development teams using tools like Jira</li>
    <li>Use GitHub or GitLab for version control and team collaboration</li>
    <li>Strengthen problem-solving abilities through real-world project development</li>
  </ul>
</div>

{/* Soft Skills */}
<div className="col-12 col-sm-6 mt-3">
  <h4>Professional & Soft Skills</h4>
  <ul className="skills-java">
    <li>Develop strong time management and productivity skills</li>
    <li>Enhance communication and professional interaction abilities</li>
    <li>Learn to work effectively in collaborative team environments</li>
  </ul>
</div>

{/* Understanding Best Practices */}
<div className="col-12 col-sm-6 mt-3">
  <h4>Development Best Practices</h4>
  <ul className="skills-java">
    <li>Write clean, structured, and maintainable code</li>
    <li>Apply industry standards such as MVC architecture and RESTful API design</li>
    <li>Improve debugging, testing, and code quality practices</li>
  </ul>
</div>

{/* Security & Optimization */}
<div className="col-12 col-sm-6 mt-3">
  <h4>Security & Performance Optimization</h4>
  <ul className="skills-java">
    <li>Follow web security practices to protect applications</li>
    <li>Optimize applications for better performance and scalability</li>
    <li>Build applications that are fast, secure, and reliable</li>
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
    font-weight: 600;
    text-align: center;
    margin-bottom: 30px;
    color: #fd910d;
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

.skills-java{
    border-left: 2px solid black;
    margin-left: 4px;
    border-top-left-radius: 20px;
    border-bottom-left-radius: 20px;
}

.skills-java li, p {
    text-align: justify;
}
      `}
    </style>
    </>
  );
};

export default SkillsDeveloped;