"use client";
import javaFullstackImg from "./java_fullstack.webp";

const Development = () => {
  return (
    <>
      {/* Roadmap Section */}
      <section className="roadmap">
        <div className="container">
          <h3>
            Java Full Stack Developer Learning Roadmap in Hyderabad, Kukatpally & KPHB
          </h3>

          <img
            src="/Coures/java_fullstack.webp"
            alt="Java Full Stack Road Map"
            className="roadmap-img"
            width={1200}
            height={450}
          />
        </div>
      </section>

      {/* Development Section */}
      <section className="development">
        <div className="container">
          <h3>Introduction to Java Full Stack Development</h3>

          <div className="card-grid">
            <div className="dev-card">
  <h4>🎨 Front-End Development</h4>
  <p>
    Focuses on building the visual part of web applications using
    technologies like HTML, CSS, and JavaScript. Modern frameworks
    such as React or Angular are used to create responsive and
    interactive user interfaces.
  </p>
</div>

<div className="dev-card">
  <h4>🖥 Back-End Development</h4>
  <p>
    Handles server-side programming, business logic, and database
    operations using Java. Databases such as MySQL or Oracle are
    used to store, manage, and retrieve application data.
  </p>
</div>

<div className="dev-card">
  <h4>🔄 Version Control</h4>
  <p>
    Version control systems like Git help developers manage code
    changes, track project history, and collaborate efficiently
    within development teams.
  </p>
</div>

<div className="dev-card">
  <h4>🚀 Deployment & Application Maintenance</h4>
  <p>
    Involves deploying applications to cloud platforms and ensuring
    smooth performance, updates, and maintenance using modern
    DevOps tools and practices.
  </p>
</div> 
</div>
        </div>
      </section>

      <style jsx>{`
        .roadmap {
          background: #f4f4f4;
          padding: 60px 20px;
          text-align: center;
        }

        .roadmap h3 {
          color: #fd910d;
          font-weight:600;
          margin-bottom: 30px;
          font-size:"26px"
        }

        .roadmap-img {
          max-width: 100%;
          height: auto;
          border-radius: 10px;
        }

        .development {
          padding: 60px 20px;
        }

        .development h3 {
          text-align: center;
          color: #fd910d;
          margin-bottom: 40px;
          font-weight: 600;
          font-size:26px;
        }

        .card-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 25px;
        }

        .dev-card {
          background: #f4f7fa;
          padding: 20px;
          border-left: 5px solid #fd910d;
          border-radius: 10px;
          box-shadow: 0 4px 12px rgba(0, 74, 173, 0.2);
          transition: all 0.3s ease;
        }

        .dev-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 18px rgba(0, 74, 173, 0.3);
        }

        .dev-card h4 {
          color: #fd910d;
          margin-bottom: 10px;
          font-size: 16px;
        }

        .dev-card p {
          font-size: 14px;
          color: #333;
          line-height: 1.6;
        }

        /* Tablet */
        @media (max-width: 992px) {
          .card-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        /* Mobile */
        @media (max-width: 600px) {
          .card-grid {
            grid-template-columns: 1fr;
          }

          .roadmap h3 {
            font-size: 24px;
          }

          .development h3 {
            font-size: 24px;
          }
        }
      `}</style>
    </>
  );
};

export default Development;