"use client";

export default function Jobopportunities() {
  const jobs = [
  {
    icon: "🧩",
    title: "Full Stack Java Developer",
    text: "Build complete web applications from front-end to back-end using HTML, CSS, JavaScript (React, Angular), Java, APIs, Git, databases, and cloud platforms. Salary range: ₹4–8 LPA."
  },
  {
    icon: "🎨",
    title: "Front-End Developer",
    text: "Create visually appealing and responsive web interfaces using HTML, CSS, JavaScript, React, Angular, and Bootstrap. Salary range: ₹3–6 LPA."
  },
  {
    icon: "🗄️",
    title: "Back-End Developer",
    text: "Design and maintain server-side logic, databases, and APIs with Java, Node.js, Python, SQL, and MongoDB. Salary range: ₹4–8 LPA."
  },
  {
    icon: "💻",
    title: "Software Engineer",
    text: "Develop and manage software solutions using Java, C++, Python, frameworks, and database systems. Salary range: ₹4–8 LPA."
  },
  {
    icon: "📐",
    title: "UI/UX Developer",
    text: "Enhance user experiences by designing intuitive interfaces using HTML, CSS, JavaScript, and modern design tools. Salary range: ₹4–8 LPA."
  },
  {
    icon: "📱",
    title: "Application Developer",
    text: "Build mobile and desktop applications using Java, React Native, Swift, APIs, and cloud technologies. Salary range: ₹4–8 LPA."
  },
  {
    icon: "🏠",
    title: "Freelance Full Stack Developer",
    text: "Work independently on end-to-end projects with the flexibility to manage your own schedule and earnings."
  },
  {
    icon: "🌐",
    title: "Web Application Developer",
    text: "Develop web applications from scratch by integrating front-end and back-end technologies seamlessly."
  },
  {
    icon: "☁️",
    title: "Cloud Developer",
    text: "Deploy and maintain cloud-based solutions using AWS, Azure, containers, and serverless architectures. Salary range: ₹6–12 LPA."
  }

  ];

  return (
    <>
      <section className="jobs-section">
        <div className="container">
          <h3 style={{fontSize:"26px",fontWeight:"600"}}>Career Opportunities for Java Full Stack Developers</h3>

          <div className="jobs-grid">
            {jobs.map((job, index) => (
              <div className="job-card" key={index}>
                <div className="job-icon">{job.icon}</div>
                <h4>{job.title}</h4>
                <p>{job.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .jobs-section {
          
          padding: 60px 20px;
          background: #f4f7fa;
        }

        .container {
          max-width: 1200px;
          margin: auto;
        }

        h3 {
          text-align: center;
          color: #fd910d;
          font-size: 22px;
          font-weight: 600;
          margin-bottom: 40px;
        }

        /* GRID SYSTEM */
        .jobs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .job-card {
          background: #e3f2fd;
          border: 2px solid #fd910d;
          border-radius: 12px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          transition: all 0.3s ease;
        }

        .job-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 25px rgba(0, 74, 173, 0.2);
        }

        .job-icon {
          font-size: 30px;
          margin-bottom: 10px;
        }

        .job-card h4 {
          color: #fd910d;
          font-weight: 600;
          margin-bottom: 10px;
          font-size: 16px;
        }

        .job-card p {
          font-size: 14px;
          line-height: 1.6;
          color: #333;
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .jobs-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* Mobile */
        @media (max-width: 600px) {
          .jobs-grid {
            grid-template-columns: 1fr;
          }

          h3 {
            font-size: 18px;
          }

          .job-card {
            padding: 18px;
          }

          .job-card p {
            font-size: 13px;
          }
        }
      `}</style>
    </>
  );
}