"use client";
import React, { useState } from "react";
import "./Technical.css";

function HRinterview() {
  const [activeIndex, setActiveIndex] = useState(null);

 const faqs = [
  {
    question: "What is the best answer for 'Why should I hire you?'",
    answer: `When an interviewer asks "Why should I hire you?", it is your opportunity to explain why you are the best candidate for the position.

Highlight Your Skills: Explain the key skills and knowledge that match the job requirements.

Mention Your Experience: Talk about your previous projects, internships, or work experience that proves your ability.

Show Your Value: Explain how you can contribute to the company's goals and help solve problems.

Be Confident: Give your answer clearly and confidently, showing that you believe in your abilities.

Example: "You should hire me because I have strong technical skills, a passion for learning, and the ability to adapt quickly. My project experience and problem-solving ability will help me contribute effectively to your team."`,
  },

  {
    question: "What questions can you ask the interviewer at the end of an interview?",
    answer: `When the interviewer asks "Do you have any questions for us?", it is a great chance to show your interest in the company.

You can ask questions such as:

• Can you tell me about the team I will be working with?  
• What does a typical day look like in this role?  
• What skills are most important to succeed in this position?  
• What are the company's goals for the next year?  
• What are the next steps in the recruitment process?

Asking thoughtful questions shows that you are interested and serious about the role.`,
  },

  {
    question: "What are some important tips for an HR interview?",
    answer: `HR interviews focus on communication skills, attitude, and personality. To perform well, follow these tips:

Communicate Clearly: Speak confidently and explain your thoughts clearly.

Show Positive Attitude: Demonstrate enthusiasm, professionalism, and willingness to learn.

Explain Your Career Goals: Be ready to talk about your career plans and how the company fits into them.

Highlight Soft Skills: Emphasize skills such as teamwork, adaptability, problem-solving, and leadership.

Prepare for Behavioural Questions: HR interviewers often ask questions about real situations, so be ready to describe your past experiences.`,
  },
];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="accordion-container mt-5">
      {faqs.map((faq, index) => (
        <div key={index} className="accordion-item shadow mb-3">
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
  );
}

export default HRinterview;