"use client";
import React, { useState } from "react";
import "./Technical.css";

function Technical_Questions() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
  {
    question: "What is placement preparation?",
    answer: `Placement preparation is the process of getting ready for job opportunities after completing your studies or training. 
It usually includes learning technical skills, practicing coding problems, improving communication, preparing for aptitude tests, and attending mock interviews.

Good placement preparation helps students understand company expectations and increases their chances of getting hired by top companies.`,
  },
  {
    question: "Why is aptitude important in campus placements?",
    answer: `Most companies conduct aptitude tests during the first round of recruitment. These tests measure logical reasoning, numerical ability, and problem-solving skills.

A strong aptitude score helps candidates move to the next rounds such as technical interviews and HR interviews. Therefore, regular practice of aptitude questions is important for students who want to succeed in placements.`,
  },
  {
    question: "How can students improve their communication skills?",
    answer: `Students can improve communication skills by practicing speaking regularly, reading books or articles, and participating in discussions or presentations.

Watching English interviews, practicing mock interviews, and recording your own speaking practice can also help build confidence and improve pronunciation.`,
  },
  {
    question: "What is a technical interview?",
    answer: `A technical interview focuses on evaluating a candidate's knowledge of programming, problem solving, and technical concepts related to the job role.

Interviewers may ask coding questions, data structures, algorithms, database queries, or questions related to the technologies mentioned in your resume.`,
  },
  {
    question: "What is an HR interview?",
    answer: `An HR interview focuses on evaluating a candidate's personality, attitude, and communication skills.

The interviewer may ask questions about your background, strengths, weaknesses, career goals, teamwork experience, and how you handle challenges.`,
  },
  {
    question: "How important is a resume for job placements?",
    answer: `A resume is the first impression a company has about a candidate. It summarizes your education, skills, projects, and experience.

A well-structured resume increases your chances of getting shortlisted for interviews. It should be clear, professional, and highlight your strongest skills and achievements.`,
  },
  {
    question: "What are mock interviews?",
    answer: `Mock interviews are practice interviews that simulate real job interview situations.

They help students improve their confidence, identify weaknesses, and learn how to answer interview questions effectively before attending real interviews.`,
  },
  {
    question: "What are the common rounds in a company recruitment process?",
    answer: `Most companies follow a structured hiring process which usually includes:

1. Aptitude Test
2. Technical Interview
3. Coding Test or Technical Assessment
4. HR Interview

Some companies may also include group discussions or practical assignments depending on the job role.`,
  },
  {
    question: "How can students prepare for coding interviews?",
    answer: `Students can prepare for coding interviews by practicing programming problems regularly on platforms like HackerRank, LeetCode, or CodeChef.

Learning data structures, algorithms, and solving real interview questions will improve problem-solving ability and increase confidence during technical interviews.`,
  },
  {
    question: "What are the benefits of internship programs?",
    answer: `Internships provide practical industry experience and help students understand real-world work environments.

They also help students build professional networks, improve technical skills, and increase the chances of getting full-time job offers after completing their training.`,
  },
];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="accordion-container">
      {faqs.map((faq, index) => (
        <div key={index} className="accordion-item shadow mb-3">
          <button
            className={`accordion-button ${activeIndex === index ? "active" : ""}`}
            onClick={() => toggleAccordion(index)}
          >
            {faq.question}
          </button>

          {activeIndex === index && (
            <div
              className="accordion-body"
              dangerouslySetInnerHTML={{ __html: faq.answer }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default Technical_Questions;