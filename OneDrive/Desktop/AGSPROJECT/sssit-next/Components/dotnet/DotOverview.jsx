export default function DotOverview() {
  return (
    <>
      <div className="client_slider">
        <div className="overview">
          <div className="container">
            <div className="First row p-0">
              <div className="col-12">
                <h3>
                  <b>
                    Overview of .Net Full Stack Developer Course in Hyderabad,
                    Kukatpally & KPHB
                  </b>
                </h3>

                <p className="mt-1">
                  Start your learning journey today with a structured and career-focused training program.
                </p>

                <p>
                  This advanced <b>DotNet Full Stack Development</b> course is designed by experienced industry professionals to provide in-depth knowledge and practical skills required to succeed in the IT industry.
                </p>

                <p>
                  Discover a comprehensive training program that prepares you to become a job-ready full stack developer.
                </p>
              </div>

              {/* SVG remains same */}
              <div className="d-flex justify-content-center my-4">
                {/* Keep your SVG as is */}
              </div>
            </div>

            <div className="Second row p-0">
              <div className="points col-12">
                <p>
                  What You’ll Gain by the End of the Training
                </p>
                <ul className="course-benefits">
                  <li>
                    <strong>Practical Exposure:</strong> Gain hands-on experience through real-time assignments, case studies, and project-based learning.
                  </li>
                  <li>
                    <strong>User Authentication & Access Control:</strong> Learn how to secure applications and manage user roles effectively.
                  </li>
                  <li>
                    <strong>Cloud Development Skills:</strong> Work with modern tools like Docker and Kubernetes to deploy applications on cloud platforms.
                  </li>
                  <li>
                    <strong>Complete Skill Set:</strong> Build strong knowledge across both front-end and back-end development.
                  </li>
                  <li>
                    <strong>Comprehensive Curriculum:</strong> Learn technologies like HTML, CSS, JavaScript, Bootstrap, ASP.NET, .NET Core, and more.
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>

        <div className="education">
          <div className="container">

            <div className="Third row p-0">
              <div className="col-12">
                <h3>
                  <b>Why Choose This Training Program?</b>
                </h3>
                <ul>
                  <li>
                    Learn from experienced trainers who guide you step-by-step to build confidence and technical expertise.
                  </li>
                  <li>
                    Get complete placement support including mock interviews, practice sessions, and career guidance.
                  </li>
                  <li>
                    Flexible learning options suitable for both students and working professionals.
                  </li>
                </ul>
              </div>
            </div>

            <div className="Four row p-0">
              <div className="col-12">
                <p className="text-center shadowed-text">
                  <b>Attend a free demo session to experience the training before enrolling!</b>
                </p>
                <p>
                  Enroll in the <strong>DotNet Full Stack Development</strong> course today and take the first step towards becoming a skilled full stack developer with strong career opportunities.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        .overview {
          background-color: #f4f7fa;
          padding: 50px 0;
        }

        .overview h3 {
          color: #fd910d;
          font-size: 26px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 30px;
          line-height: 32px;
        }

        .First p {
          font-family: 'Quicksand', sans-serif;
          text-align: justify;
        }

        .client_slider {
          align-items: center;
        }

        .client_slider strong {
          font-weight: 600;
        }

        .client_slider .Second {
          font-size: 14px;
          text-align: justify;
          font-family: 'Quicksand', sans-serif;
        }

        .client_slider .points {
          font-size: 15px;
        }

        .points p {
          font-weight: 600;
          font-family: 'Quicksand', sans-serif;
        }

        .course-benefits li {
          margin-top: 10px;
          text-align: justify;
        }

        .Third h3 {
          font-family: 'Quicksand', sans-serif;
          font-size: 26px;
          font-weight: 600;
          color: #fd910d;
          text-align: center;
          margin-bottom: 30px;
        }

        .Third li {
          font-size: 15px;
        }

        .Four b {
          font-weight: 600;
          color: #fd910d;
        }

        .Four strong {
          font-weight: 600;
        }

        .education {
          padding: 50px 0;
        }
      `}</style>
    </>
  );
}