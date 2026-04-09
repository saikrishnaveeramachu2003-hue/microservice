"use client";

export default function MarketTrend() {
  const trends = [
  
  {
    title: "Growing Demand for Java Full Stack Developers",
    text: "Java Full Stack Developers are highly valued for their ability to manage both front-end and back-end development, reducing the need for multiple specialists."
  },
  {
    title: "Expansion of Web & Mobile Applications",
    text: "The rapid growth of web and mobile applications continues to increase the demand for skilled full stack developers."
  },
  {
    title: "Growth of Startups & Tech Companies",
    text: "Many startups and technology companies rely on versatile full stack developers to build scalable and cost-effective solutions."
  },
  {
    title: "Remote Work & Freelancing Opportunities",
    text: "Full stack developers can explore global career opportunities through remote jobs and freelancing platforms."
  },
  {
    title: "Integration with Cloud Technologies",
    text: "Knowledge of cloud platforms such as AWS, Azure, and Google Cloud along with tools like Docker and Kubernetes is becoming increasingly important."
  },
  {
    title: "Advancing Frameworks & Development Tools",
    text: "Developers continuously learn and work with modern frameworks and technologies like React, Angular, and other evolving tools."
  },
  {
    title: "Wide Range of Career Opportunities",
    text: "Job opportunities are available across industries such as e-commerce, fintech, healthcare, and digital services."
  },
  {
    title: "Competitive Salaries & Career Growth",
    text: "Java Full Stack Developers enjoy strong salary packages and excellent long-term career growth."
  },
  {
    title: "Continuous Learning & Specialization",
    text: "Developers can further specialize in areas such as front-end development, back-end development, or cloud technologies."
  }

  ];

  return (
    <>
      <section className="trend-section">
        <div className="container">
          <h3>Market Trends for Java Full Stack Developers</h3>

          <div className="trend-grid">
            {trends.map((item, index) => (
              <div className="trend-card" key={index}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .trend-section {
          background: #ffffff;
          padding: 60px 20px;
        }

        .container {
          max-width: 1200px;
          margin: auto;
        }

        h3 {
          text-align: center;
          color: #fd910d;
          font-weight: 600;
          margin-bottom: 40px;
          font-size: 26px;
        }

        /* GRID */
        .trend-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .trend-card {
          background: #f4f7fa;
          border-left: 4px solid #fd910d;
          padding: 20px;
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        .trend-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 74, 173, 0.15);
        }

        .trend-card h4 {
          color: #fd910d;
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .trend-card p {
          font-size: 14px;
          line-height: 1.6;
          color: #333;
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .trend-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* Mobile */
        @media (max-width: 600px) {
          .trend-grid {
            grid-template-columns: 1fr;
          }

          h3 {
            font-size: 18px;
          }

          .trend-card {
            padding: 18px;
          }

          .trend-card p {
            font-size: 13px;
          }
        }
      `}</style>
    </>
  );
}