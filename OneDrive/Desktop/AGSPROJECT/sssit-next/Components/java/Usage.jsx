"use client";

const Usage = () => {
  return (
    <>
      <section className="usage py-5">
        <div className="container">

          <div className="row mb-4">
            <div className="col-12 text-center">
              <h3 className="fw-bold" style={{color:"#fd910d"}}>
  Where Are Java Full Stack Developers Used?
</h3>

<p className="mt-3">
  Java Full Stack Developers are in demand across many industries because of
  their ability to work on both front-end and back-end development. They play
  an important role in building complete web applications and software
  solutions for various sectors.
</p>
            </div>
          </div>

          <div className="row g-4">

            {/* LEFT COLUMN */}
<div className="col-12 col-lg-6">
  <div className="accordion" id="accordionLeft">
    {[
      {
        id: "one",
        title: "💻 Web Application Development",
        text:
          "Creating modern, responsive web applications and dynamic websites tailored for business and enterprise needs."
      },
      {
        id: "two",
        title: "🛒 E-Commerce Solutions",
        text:
          "Developing scalable e-commerce platforms with secure payment systems and efficient backend management."
      },
      {
        id: "three",
        title: "📱 Social Networking Platforms",
        text:
          "Building engaging and scalable social media platforms designed to handle large user interactions."
      },
      {
        id: "four",
        title: "💰 Financial Technology (FinTech)",
        text:
          "Designing secure financial solutions including online banking systems, digital wallets, and payment processing platforms."
      },
      {
        id: "five",
        title: "💉 Healthcare Technology (HealthTech)",
        text:
          "Developing reliable healthcare applications such as telemedicine systems and patient management solutions."
      }
    ].map((item) => (
      <div className="accordion-item shadow-sm mb-3" key={item.id}>
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target={`#collapse-${item.id}`}
          >
            {item.title}
          </button>
        </h2>
        <div
          id={`collapse-${item.id}`}
          className="accordion-collapse collapse"
          data-bs-parent="#accordionLeft"
        >
          <div className="accordion-body">{item.text}</div>
        </div>
      </div>
    ))}
  </div>
</div>

{/* RIGHT COLUMN */}
<div className="col-12 col-lg-6">
  <div className="accordion" id="accordionRight">
    {[
      {
        id: "six",
        title: "🏢 Enterprise Software Development",
        text:
          "Building robust enterprise solutions including dashboards, internal tools, and business management systems."
      },
      {
        id: "seven",
        title: "🚀 Startup Technology Solutions",
        text:
          "Providing end-to-end development support for startups, from user interfaces to backend systems."
      },
      {
        id: "eight",
        title: "📲 Mobile Application Back-End",
        text:
          "Developing secure APIs and backend services to support mobile and hybrid applications."
      },
      {
        id: "nine",
        title: "🎮 Gaming Platforms",
        text:
          "Handling backend systems for games, including player data, game logic, and multiplayer functionality."
      },
      {
        id: "ten",
        title: "☁ Cloud-Based Applications",
        text:
          "Building scalable cloud solutions using modern technologies to ensure reliability and performance."
      }
    ].map((item) => (
      <div className="accordion-item shadow-sm mb-3" key={item.id}>
        <h2 className="accordion-header">
          <button 
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target={`#collapse-${item.id}`}
          >
            {item.title}
          </button>
        </h2>
        <div
          id={`collapse-${item.id}`}
          className="accordion-collapse collapse"
          data-bs-parent="#accordionRight"
        >
          <div className="accordion-body">{item.text}</div>
        </div>
      </div>
    ))}
  </div>
</div>
          </div>
        </div>
      </section>

      <style>{`
        .usage {
          background: #f4f7fa;
        }

        .usage h3 {
          font-size: 26px;
          font-weight:600;
        }

        .accordion-item {
          border-left: 3px solid #fd910d;
          border-radius: 6px;
          overflow: hidden;
        }

        .accordion-button {
          font-weight: 600;
        }

        .accordion-button:not(.collapsed) {
          background-color: #e9f2ff;
          color: #fd910d;
          box-shadow: none;
        }

        /* Mobile Fix */
        @media (max-width: 768px) {
          .usage h3 {
            font-size: 18px;
          }

          .accordion-body {
            font-size: 14px;
          }
        }
      `}</style>
    </>
  );
};

export default Usage;