"use client";

import { useState } from "react";

export default function General() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
  {
    question: "Why are technical skills important for students?",
    answer: `Technical skills help students become more productive and confident.
They allow students to adapt to new technologies and tools.
Strong technical knowledge increases employability in today's competitive job market.`,
  },
  {
    question: "What are the most important technical skills today?",
    answer: `Some of the most valuable technical skills include:
• Programming Languages (Python, Java, JavaScript)
• Cloud Computing (AWS, Microsoft Azure)
• Artificial Intelligence and Machine Learning
• Digital Marketing
• Data Analysis and Visualization`,
  },
  {
    question: "What are the best tips for a job interview?",
    answer: `Prepare well before the interview:
• Research the company and its products or services
• Understand the job role and responsibilities
• Dress professionally and confidently
• Arrive at least 10–15 minutes early
• Listen carefully and answer clearly`,
  },
  {
    question: "Will social media replace traditional marketing?",
    answer: `Social media has transformed marketing, but it has not completely replaced traditional marketing.

Both methods work best when used together. Combining digital marketing with traditional marketing strategies helps businesses reach a wider audience and achieve better results.`,
  },
];

  const toggleAccordion = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <div className="accordion-container">
        <h2 className="faq-title">Interview Preparation FAQs</h2>

        {faqs.map((faq, index) => (
          <div key={index} className="accordion-item">
            <button
              className={`accordion-button ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => toggleAccordion(index)}
            >
              <span className="question-text">{faq.question}</span>
              <span className="arrow">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            <div
              className={`accordion-body ${
                activeIndex === index ? "show" : ""
              }`}
            >
              {activeIndex === index &&
                faq.answer.split("\n").map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .accordion-container {
          max-width: 900px;
          margin: 50px auto;
          padding: 20px;
           
        }

        .faq-title {
          text-align: center;
          margin-bottom: 30px;
          font-weight: 700;
          color: #fd901d;
          font-size: 28px;
        }

        .accordion-item {
          margin-bottom: 15px;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          background: #fd901d;
          color:#fff;
        }

        .accordion-button {
          width: 100%;
          padding: 18px;
          
        
          font-size: 16px;
          font-weight: 600;
          border: none;
          text-align: left;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .accordion-button.active {
          background: #fd901d;
        }

        .question-text {
          flex: 1;
          padding-right: 10px;
        }

        .accordion-body {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease, padding 0.3s ease;
          background: #fd901d;
          padding: 0 18px;
          color:black;
        }

        .accordion-body.show {
          max-height: 500px;
          padding: 18px;
        }

        .accordion-body p {
          margin: 8px 0;
          color: #fff;
          font-size: 15px;
          line-height: 1.6;
        }

        .arrow {
          font-size: 22px;
          font-weight: bold;
          margin-left: 10px;
        }

        /* ✅ MOBILE OPTIMIZATION */
        @media (max-width: 768px) {
          .accordion-container {
            padding: 15px;
            margin: 30px auto;
          }

          .faq-title {
            font-size: 22px;
          }

          .accordion-button {
            font-size: 14px;
            padding: 16px;
          }

          .accordion-body p {
            font-size: 14px;
          }

          .arrow {
            font-size: 20px;
          }
        }
      `}</style>
    </>
  );
}