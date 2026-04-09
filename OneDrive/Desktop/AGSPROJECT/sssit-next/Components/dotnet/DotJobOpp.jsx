export default function DotJobopp() {
  return (
    <>
      <div className="client_sliderX">
        <div className="container">

          <div className="row">
            <div className="col-12 text-center mb-4">
              <h3>
                <b>Career Opportunities for DotNet Full Stack Developers</b>
              </h3>
            </div>
          </div>

          <div className="row">

            {/* Full Stack */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="job-card">
                <h4>
                  <i className="fas fa-layer-group job-icon fullstack-icon"></i>
                  DotNet Full Stack Developer
                </h4>
                <p>
                  Responsible for end-to-end development including front-end, back-end, APIs, and databases using technologies like React, Angular, .NET, and cloud platforms. 
                  <br />💰 Salary: ₹4 LPA – ₹8 LPA
                </p>
              </div>
            </div>

            {/* Frontend */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="job-card">
                <h4>
                  <i className="fas fa-palette job-icon frontend-icon"></i>
                  Front-End Developer
                </h4>
                <p>
                  Focuses on building responsive and user-friendly interfaces using HTML, CSS, JavaScript, and frameworks like React or Angular.
                  <br />💰 Salary: ₹3 LPA – ₹6 LPA
                </p>
              </div>
            </div>

            {/* Backend */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="job-card">
                <h4>
                  <i className="fas fa-server job-icon backend-icon"></i>
                  Back-End Developer
                </h4>
                <p>
                  Works on server-side logic, APIs, and database management using .NET, SQL, and cloud services.
                  <br />💰 Salary: ₹4 LPA – ₹8 LPA
                </p>
              </div>
            </div>

            {/* Software Engineer */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="job-card">
                <h4>
                  <i className="fas fa-code job-icon software-icon"></i>
                  Software Engineer
                </h4>
                <p>
                  Designs and develops scalable software applications using .NET, databases, and modern frameworks.
                  <br />💰 Salary: ₹4 LPA – ₹8 LPA
                </p>
              </div>
            </div>

            {/* UI/UX */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="job-card">
                <h4>
                  <i className="fas fa-drafting-compass job-icon uiux-icon"></i>
                  UI/UX Developer
                </h4>
                <p>
                  Enhances user experience by designing intuitive interfaces using modern design tools and front-end technologies.
                  <br />💰 Salary: ₹4 LPA – ₹8 LPA
                </p>
              </div>
            </div>

            {/* App Dev */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="job-card">
                <h4>
                  <i className="fas fa-mobile-alt job-icon app-icon"></i>
                  Application Developer
                </h4>
                <p>
                  Builds mobile and desktop applications using .NET and modern frameworks with full-stack capabilities.
                  <br />💰 Salary: ₹4 LPA – ₹8 LPA
                </p>
              </div>
            </div>

            {/* Freelance */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="job-card">
                <h4>
                  <i className="fas fa-laptop-house job-icon freelance-icon"></i>
                  Freelance Developer
                </h4>
                <p>
                  Works independently on various projects, offering flexible solutions with full-stack expertise.
                  <br />💰 Income: ₹4 LPA – ₹8 LPA+
                </p>
              </div>
            </div>

            {/* Web App */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="job-card">
                <h4>
                  <i className="fas fa-globe job-icon webapp-icon"></i>
                  Web Application Developer
                </h4>
                <p>
                  Develops complete web applications including UI, backend services, and database integration.
                  <br />💰 Salary: ₹4 LPA – ₹8 LPA
                </p>
              </div>
            </div>

            {/* Cloud */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="job-card">
                <h4>
                  <i className="fas fa-cloud job-icon cloud-icon"></i>
                  Cloud Developer
                </h4>
                <p>
                  Builds and deploys scalable cloud-based applications using AWS, Azure, and container technologies.
                  <br />💰 Salary: ₹6 LPA – ₹12 LPA
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style>
        {`
        .client_sliderX {
          width: 100%;
          padding: 50px 0;
          background: #f4f7fa;
          font-family: Quicksand, sans-serif;
        }

        .client_sliderX h3 {
          color: #fd910d;
          font-weight: 600;
          font-size: 26px;
        }

        .job-card {
          background-color: #fff;
          border: 2px solid #fd910d;
          border-radius: 10px;
          padding: 15px;
          margin: 10px;
          box-shadow: 0 4px 10px #0000001a;
          transition: 0.3s ease;
        }

        .job-card:hover {
          transform: translateY(-5px);
        }

        .job-card h4 {
          font-size: 1.1rem;
          margin-bottom: 10px;
          color: #fd910d;
          font-weight: 600;
        }

        .job-card p {
          font-size: 0.9rem;
          color: #333;
          line-height: 1.5;
        }

        .job-icon {
          margin-right: 8px;
        }
        `}
      </style>
    </>
  );
}