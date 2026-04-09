"use client";
import React, { useState } from "react";

export default function Contacthr() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Contact HR",
      answer: [
        "B. ARUN Kumar",
        "HR Manager",
        "AGSIT Computer Education",
        "Mobile: 9390342934",
        "Email: hrmanager@sssit.info",
      ],
      image: "https://www.sssit.info/images/SSS_It_Left_Student.webp",
    },
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      <div className="accordion-container">
        {faqs.map((faq, index) => (
          <div key={index} className="accordion-item">

            {/* Accordion Button */}
            <button
              className={`accordion-button ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => toggleAccordion(index)}
            >
              {faq.question}
<span className="icon">
  {activeIndex === index ? "−" : "+"}
</span>
          
            </button>

            {/* Accordion Body */}
            {activeIndex === index && (
              <div className="accordion-body">
                <div className="content-wrapper">

                  {/* Image */}
                  {faq.image && (
                    <div className="image-box">
                      <img src={faq.image} alt="HR" />
                    </div>
                  )}

                  {/* Text Content */}
                  <div className="text-box">
                    {faq.answer.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>

                </div>
              </div>
            )}

          </div>
        ))}
      </div>

      {/* ================= STYLES ================= */}
      <style jsx>{`
  .accordion-container {
    max-width: 500px;
    margin: 50px auto;
    font-family: 'Google Sans Flex', sans-serif;
  }

  .accordion-item {
    background: #fff;
    border-radius: 12px;
    margin-bottom: 20px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }

  /* ===== BUTTON STYLE UPDATED ===== */
  .accordion-button {
  width: 100%;
  padding: 15px 20px;
  border: none;
  background: #FD901d;
  color: #ffffff;
  font-size: 16px; 
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
}

  .accordion-button:hover {
    background: #FD901D;        /* Slightly darker on hover */
  }

  .accordion-button.active {
    background: #FD901d;
    color: #fcfcfc;
  }

.icon {
  margin-left: 290px;   /* 👈 THIS pushes icon to extreme right */
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #ffffff;
  color: #FD901d;
  font-size: 15px;
  font-weight: bold;
}

  .accordion-body {
    padding: 25px;
    animation: fadeIn 0.3s ease-in-out;
  }

.content-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;   /* Centers the whole block */
  gap: 40px;
  max-width: 600px;
  margin: 0 auto;            /* Centers inside accordion */
}
  .image-box {
  flex: 0 0 auto;
}

.text-box {
  flex: 1;
}

.image-box img {
  width: 220px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

  .text-box p {
    margin: 8px 0;
    font-size: 16px;
    line-height: 1.6;
    text-align:justify;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

@media (max-width: 768px) {
  .content-wrapper {
    flex-direction: column;
    text-align: center;
  }
}

    .image-box img {
      width: 180px;
    }
  }
`}</style>
    </>
  );
}