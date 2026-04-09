"use client";


import Image from "next/image";
const PythonDevelopment = () => {
  return (
    <>
      {/* Roadmap Section */}
      <section className="roadmap py-5">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <h3 className="maps ">
                 Structured Pathway to Becoming a Python Full Stack Developer

              </h3>
             <div>
              <Image
  src="/Coures/python_fullstack.webp"
  alt="Python Full Stack SSSIT"
  width={1300}
  height={550}
  className="banner-img"
/>

             </div>

             
            </div>
          </div>
        </div>
      </section>

      {/* Development Section */}
      <section className="development py-5">
        <div className="container">

          <div className="row mb-4">
            <div className="col-12 text-center">
              <h3 className="maps ">
                Overview of Python Full Stack

              </h3>
            </div>
          </div>

          <div className="row g-4">

            {/* Card 1 */}
            <div className="col-12 col-md-6">
              <div className="dev-card h-100">
                <h5>🔧 Web Development</h5>
                <p>
                  They design and implement dynamic websites, leveraging Python for server-side logic and JavaScript frameworks for interactive user interfaces.

                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-12 col-md-6">
              <div className="dev-card h-100">
                <h5>🖥️ Back-End Development</h5>
                <p>
                  Develop expertise in database management, API integration, and server-side logic with tools like PostgreSQL, MySQL, MongoDB, and REST/GraphQL.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-12 col-md-6">
              <div className="dev-card h-100">
                <h5>🧑‍🤝‍🧑 Version Control</h5>
                <p>
                  - Leverage Git-based platforms like GitHub and GitLab for version control, collaboration, and efficient team workflows.



                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="col-12 col-md-6">
              <div className="dev-card h-100">
                <h5>☁️ Deployment & Administration</h5>
                <p>
                  Implement cloud deployment strategies on AWS, Azure, and GCP with CI/CD pipelines and DevOps practices to achieve scalability and automation.

                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <style>{`
        .roadmap {
          background: #f4f4f4;
        }
        .maps {
            font-size:26px;
            font-weight:600;
            color: #fd901d;

          }

        .development {
          background: #ffffff;
        }

        .dev-card {
          background: #f8f9fa;
          border-left: 5px solid #fd901d;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 6px 20px rgba(0, 74, 173, 0.1);
          transition: transform 0.3s ease;
        }

        .dev-card:hover {
          transform: translateY(-5px);
        }

        .dev-card h5 {
          color: #fd901d;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .dev-card p {
          font-size: 14px;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .roadmap h3,
          .development h3 {
            font-size: 26px;
          }

          .dev-card p {
            font-size: 13px;
          }
        }
      `}</style>
    </>
  );
};

export default PythonDevelopment;