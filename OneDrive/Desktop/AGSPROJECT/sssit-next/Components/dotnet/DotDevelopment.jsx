"use client";

import Image from "next/image";

const DotDevelopment = () => {
  return (
    <>
      {/* ROADMAP SECTION */}
      <div className="roadmap">
        <div className="container">
          <h3 className="title">
            Roadmap to Become a DotNet Full Stack Developer in Hyderabad,
            Kukatpally & KPHB
          </h3>

          <div className="image-wrapper">
            <Image
              src="/Coures/Dotnetpic.webp"
              alt="DotNet Full Stack Roadmap"
              width={1200}
              height={400}
              className="responsive-img"
              priority
            />
          </div>
        </div>
      </div>

      {/* DEVELOPMENT SECTION */}
      <div className="development container">
        <h3 className="title">What is DotNet Full Stack Development?</h3>

        <div className="row-custom">
          <div className="card">
            <h4>🔧 Front-End Development</h4>
            <p>
              Focuses on designing interactive and responsive user interfaces using HTML, CSS, and JavaScript. Modern frameworks like React or Angular enhance performance and user experience.
            </p>
          </div>

          <div className="card">
            <h4>🖥️ Back-End Development</h4>
            <p>
              Involves building server-side logic, handling databases, and developing APIs using .NET technologies along with databases like MySQL or Oracle.
            </p>
          </div>

          <div className="card">
            <h4>👥 Version Control</h4>
            <p>
              Tools like Git are used to track code changes, manage versions, and enable smooth collaboration among development teams.
            </p>
          </div>

          <div className="card">
            <h4>☁️ Deployment & Management</h4>
            <p>
              Applications are deployed on cloud platforms and maintained using modern DevOps practices for scalability and reliability.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .roadmap {
          background: #f4f4f4;
          padding: 50px 20px;
          text-align: center;
        }

        .development {
          padding: 50px 20px;
        }

        .title {
          color: #fd910d;
          font-weight: 600;
          font-size: 26px;
          margin-bottom: 30px;
        }

        @media (max-width: 768px) {
          .title {
            font-size: 18px;
            line-height: 28px;
          }
        }

        .image-wrapper {
          display: flex;
          justify-content: center;
        }

        .responsive-img {
          max-width: 100%;
          height: auto;
          border-radius: 10px;
        }

        .row-custom {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .card {
          border-left: 5px solid #fd910d;
          padding: 20px;
          background: #f4f4f4;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: 0.3s ease;
        }

        .card:hover {
          transform: translateY(-5px);
        }

        .card h4 {
          color: #fd910d;
          margin-bottom: 10px;
        }

        @media (max-width: 768px) {
          .row-custom {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default DotDevelopment;