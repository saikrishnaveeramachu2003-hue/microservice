const PythonUsage = () => {
  return (
    <>
      <section className="usage">
        <div className="container">
          {/* Heading */}
          <div className="row">
            <div className="col-12 text-center">
              <h3> Applications of Python Full Stack Development</h3>
              <p className="usage-desc">
                Python Full Stack Developers are in high demand across multiple
                industries due to their ability to handle both front-end and
                back-end development efficiently.
              </p>
            </div>
          </div>

          <div className="row mt-4 g-4">
            {/* LEFT COLUMN */}
            <div className="col-12 col-lg-6">
              <div className="accordion" id="accordionLeft">
                {[
  {
    "id": "one",
    "title": "💻 Web Development",
    "text": "Frameworks like Django, Flask, and FastAPI empower developers to build secure, scalable, and high-performance web applications."
  },
  {
    "id": "two",
    "title": "🛒 E-Commerce Platforms",
    "text": "Python drives online retail solutions, powering shopping carts, payment gateways, product catalogs, and order management systems."
  },
  {
    "id": "three",
    "title": "📱 Social Networking Platforms",
    "text": "Python is leveraged to create fast, secure, and scalable social media applications that connect millions of users worldwide."
  },
  {
    "id": "four",
    "title": "💰 FinTech",
    "text": "From trading platforms to crypto apps, Python supports secure online payments and personal finance tools across the fintech industry."
  },
  {
    "id": "five",
    "title": "💉 HealthTech",
    "text": "Python enables the development of electronic health record systems, medical management applications, and secure healthcare solutions."
  }
]
                .map((item) => (
                  <div className="accordion-item" key={item.id}>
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
    "id": "six",
    "title": "🏢 Enterprise Software",
    "text": "Python enables the development of enterprise-grade solutions such as dashboards, automation systems, and performance monitoring tools."
  },
  {
    "id": "seven",
    "title": "🚀 Startups",
    "text": "Startups leverage Python Full Stack Developers to rapidly build MVPs and scale their products with efficiency."
  },
  {
    "id": "eight",
    "title": "📲 Mobile App Backend",
    "text": "Python powers backend APIs that support mobile applications across Android and iOS platforms."
  },
  {
    "id": "nine",
    "title": "🎮 Gaming Industry",
    "text": "Python is used to create multiplayer servers, matchmaking systems, leaderboards, and dynamic in-game events."
  },
  {
    "id": "ten",
    "title": "☁ Cloud & SaaS Applications",
    "text": "Python supports the design and deployment of scalable SaaS solutions on cloud platforms like AWS, Azure, and Google Cloud."
  }
].map((item) => (
                  <div className="accordion-item" key={item.id}>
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
          padding: 70px 0;
        }

        .usage h3 {
          font-size:26px;
          font-weight:600;
          color: #fd901d;
          margin-bottom: 20px;
        }

        .usage-desc {
          max-width: 750px;
          margin: 0 auto;
          text-align: center;
        }

        .usage .accordion-item {
          margin-bottom: 12px;
          border-left: 3px solid #fd901d;
          border-radius: 6px;
          overflow: hidden;
        }

        .usage .accordion-button {
          font-weight: 600;
          font-size: 15px;
        }

        .usage .accordion-button:not(.collapsed) {
          background-color: #e3f2fd;
          color: #fd901d;
          box-shadow: none;
        }

        .usage .accordion-body {
          font-size: 14px;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .usage {
            padding: 50px 15px;
          }

          .usage h3 {
            font-size: 26px;
          }
        }
      `}</style>
    </>
  );
};

export default PythonUsage;