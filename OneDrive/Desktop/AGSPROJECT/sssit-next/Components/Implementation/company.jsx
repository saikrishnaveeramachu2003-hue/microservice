"use client";
import React, { useState } from "react";

export default function Company() {
  const [activeIndex, setActiveIndex] = useState(null);

const faqs = [
  {
    question: "How should I prepare for a TCS interview?",
    answer: `Preparing properly can greatly increase your chances of clearing a TCS interview.

TCS interviews generally include two main rounds: Technical Interview and HR Interview.

Technical Interview:
This round tests your technical knowledge related to programming, databases, problem solving, and the technologies mentioned in your resume. You may also be asked questions about your academic projects.

HR Interview:
This round focuses on your communication skills, personality, career goals, and attitude toward work. Be confident and answer honestly with clear explanations.

Resume Preparation:
Make sure you understand every point mentioned in your resume, including projects, internships, certifications, and achievements.

Mock Interviews:
Practice mock interviews with friends, mentors, or trainers to improve your confidence and communication skills.

Stay Updated:
Follow current industry trends, company news, and basic technical concepts.

Most importantly, stay confident, speak clearly, and maintain a positive attitude during the interview.`,
  },

  {
    question:
      "I cleared the TCS interview but did not receive further communication. What should I do?",
    answer: `If you have cleared the interview but have not received any further communication, you can follow these steps:

Check Your Email Regularly:
Look for updates in your inbox, spam folder, or promotions tab, as sometimes official emails may be filtered.

Visit the Official TCS Website:
Check the recruitment or career section for updates regarding your application status.

Contact HR:
If possible, try to find the HR contact details from the recruitment email or company website and politely ask about your status.

Use LinkedIn:
You can search for TCS recruiters or HR professionals on LinkedIn and send a professional message asking for guidance.

Send a Follow-Up Email:
If you haven't received any response after 1–2 weeks, send a polite follow-up email expressing your interest in the role and asking about the next steps.`,
  },
];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      <div className="accordion-container">
        <h2 className="accordion-title">Interview Preparation FAQs</h2>

        {faqs.map((faq, index) => (
          <div key={index} className="accordion-item">
            <button
              className={`accordion-button ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => toggleAccordion(index)}
            >
              {faq.question}
              
            </button>

            {activeIndex === index && (
              <div className="accordion-body">
                {faq.answer.split("\n").map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ================= STYLES ================= */}
      <style jsx>{`
        .accordion-container {
          max-width: 900px;
          margin: 60px auto;
          padding: 20px;
          font-family: 'Poppins', sans-serif;
        }

        .accordion-title {
          text-align: center;
          color: #fd901d;
          margin-bottom: 30px;
          font-weight: 700;
        }

        .accordion-item {
          background: #fd901d;
          border-radius: 10px;
          margin-bottom: 15px;
      
          overflow: hidden;
          color: #fff
        }

        .accordion-button {
          width: 100%;
          padding: 15px 20px;
          background: #fd901d;
          border: none;
          text-align: left;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: 0.3s;
          color:#fff
        }

        .accordion-button:hover {
          background: #fd901d;
        }

        .accordion-button.active {
          background: #fd901d;
          color: #fff;
        }

      

        .accordion-body {
          padding: 20px;
          animation: fadeIn 0.3s ease-in-out;
        }

        .accordion-body p {
          margin-bottom: 10px;
          line-height: 1.6;
          color: #fff;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .accordion-container {
            padding: 15px;
          }

          .accordion-button {
            font-size: 14px;
          }
        }
      `}</style>
    </>
  );
}