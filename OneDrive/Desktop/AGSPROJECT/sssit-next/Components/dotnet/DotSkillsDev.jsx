const DotSkillsDev = () => {
  return (
    <>
      <div className="skilldev">
        <div className="container">

          <div className="row">
            <div className="col-12 text-center">
              <h3>
                <b>Skills You Will Gain from DotNet Full Stack Developer Course</b>
              </h3>
            </div>
          </div>

          <div className="row">

            {/* Front-End */}
            <div className="col-12 col-sm-6 mt-3">
              <h4>Front-End Development Skills</h4>
              <ul className="skills-dotnet">
                <li>Understand core concepts of HTML, CSS, and JavaScript</li>
                <li>Work with modern frameworks like React and Angular</li>
                <li>Build responsive and mobile-friendly web applications</li>
              </ul>
            </div>

            {/* Back-End */}
            <div className="col-12 col-sm-6 mt-3">
              <h4>Back-End Development Skills</h4>
              <ul className="skills-dotnet">
                <li>Develop server-side applications using C# and .NET</li>
                <li>Manage databases such as SQL Server and MySQL</li>
                <li>Design and integrate RESTful APIs</li>
                <li>Implement authentication and authorization systems</li>
              </ul>
            </div>

            {/* Cloud */}
            <div className="col-12 col-sm-6 mt-3">
              <h4>Cloud & Deployment Skills</h4>
              <ul className="skills-dotnet">
                <li>Deploy applications using AWS, Azure, and Google Cloud</li>
                <li>Understand containerization with Docker and Kubernetes</li>
                <li>Build scalable and cloud-ready applications</li>
              </ul>
            </div>

            {/* DevOps */}
            <div className="col-12 col-sm-6 mt-3">
              <h4>DevOps & Automation</h4>
              <ul className="skills-dotnet">
                <li>Automate build, testing, and deployment processes</li>
                <li>Work with CI/CD tools like Jenkins</li>
                <li>Understand infrastructure and deployment automation</li>
              </ul>
            </div>

            {/* Project */}
            <div className="col-12 col-sm-6 mt-3">
              <h4>Project Development Skills</h4>
              <ul className="skills-dotnet">
                <li>Work with Agile tools like Jira for project tracking</li>
                <li>Use GitHub/GitLab for version control and collaboration</li>
                <li>Improve problem-solving through real-time projects</li>
              </ul>
            </div>

            {/* Soft Skills */}
            <div className="col-12 col-sm-6 mt-3">
              <h4>Professional & Soft Skills</h4>
              <ul className="skills-dotnet">
                <li>Enhance time management and productivity</li>
                <li>Improve communication and teamwork skills</li>
                <li>Collaborate effectively in team environments</li>
              </ul>
            </div>

            {/* Best Practices */}
            <div className="col-12 col-sm-6 mt-3">
              <h4>Development Best Practices</h4>
              <ul className="skills-dotnet">
                <li>Write clean and maintainable code using design patterns</li>
                <li>Follow MVC architecture and REST API standards</li>
                <li>Strengthen debugging and testing techniques</li>
              </ul>
            </div>

            {/* Security */}
            <div className="col-12 col-sm-6 mt-3">
              <h4>Security & Performance Optimization</h4>
              <ul className="skills-dotnet">
                <li>Apply best practices for web application security</li>
                <li>Optimize performance and scalability of applications</li>
                <li>Build fast, secure, and efficient software solutions</li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      <style>
        {`
        .skilldev {
          background: #fff;
          padding: 50px 0;
        }

        .skilldev h3 {
          font-size: 26px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 30px;
          color: #fd910d;
          line-height: 32px;
        }

        .skilldev h4 {
          font-size: 14px;
          font-weight: 700;
          color: #fd910d;
        }

       .skills-dotnet {
  border-left: 2px solid #fd910d;
  padding-left: 25px;
  margin-top: 10px;
}

.skills-dotnet li {
  margin-bottom: 10px;
  text-indent: -5px;   /* aligns bullet nicely */
  padding-left: 10px;
}
        `}
      </style>
    </>
  );
};

export default DotSkillsDev;