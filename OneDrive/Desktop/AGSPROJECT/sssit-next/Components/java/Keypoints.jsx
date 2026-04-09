"use client";

export default function Keypoints() {
  const points = [
   
  {
    title: "Become a Skilled Java Full Stack Developer",
    text: "Designed for beginners and professionals to build strong full stack development skills and grow in the IT industry.",
  },
  {
    title: "Free Demo Sessions",
    text: "Attend complimentary demo classes to understand our training approach and course structure.",
  },
  {
    title: "Experienced Trainers",
    text: "Learn from highly skilled trainers with strong technical knowledge and real-world development experience.",
  },
  {
    title: "Industry-Focused Curriculum",
    text: "Course content designed according to current industry standards covering both front-end and back-end technologies.",
  },
  {
    title: "High Career Demand",
    text: "Java Full Stack Development is one of the most in-demand career paths in the software industry.",
  },
  {
    title: "Hands-on Practical Training",
    text: "Gain practical experience through coding exercises, lab sessions, and project-based learning.",
  },
  {
    title: "Beginner to Advanced Learning",
    text: "Step-by-step training that starts with fundamentals and gradually moves to advanced concepts.",
  },
  {
    title: "Interview & Career Preparation",
    text: "Prepare for technical interviews with guidance on coding, problem-solving, and industry expectations.",
  },
  {
    title: "Real-Time Project Experience",
    text: "Work on real-world projects to gain practical exposure and strengthen your development skills.",
  },
  {
    title: "Affordable Training Fees",
    text: "Quality technical training offered at a cost-effective and student-friendly price.",
  },
  {
    title: "Effective Learning Method",
    text: "Interactive sessions with practical demonstrations and problem-solving techniques.",
  },
  {
    title: "Start Your Learning Journey",
    text: "Join our online or classroom training programs in Hyderabad and begin your career in software development.",
  }

  ];

  return (
    <>
      <section className="key-section">
        <div className="container">
          <h3 style={{color:"#fd910d"}}>Java Full Stack Course Highlights</h3>

          <div className="key-grid">
            {points.map((item, index) => (
              <div className="key-card" key={index}>
                <h4 >{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .key-section {
          padding: 60px 20px;
          background: #ffffff;
        }

        .container {
          max-width: 1200px;
          margin: auto;
        }

        h3 {
          text-align: center;
          color:"#fd910d";
          font-weight: 600;
          margin-bottom: 40px;
          font-size: 26px;
        }

        /* GRID */
        .key-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .key-card {
          background: #f4f7fa;
          border-left: 4px solid #fd910d;
          padding: 20px;
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        .key-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 74, 173, 0.15);
        }

        .key-card h4 {
          color: "#fd910d";
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .key-card p {
          font-size: 14px;
          line-height: 1.6;
          color: #333;
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .key-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* Mobile */
        @media (max-width: 600px) {
          .key-grid {
            grid-template-columns: 1fr;
          }

         

          .key-card {
            padding: 18px;
          }

          .key-card p {
            font-size: 13px;
          }
        }
      `}</style>
    </>
  );
}