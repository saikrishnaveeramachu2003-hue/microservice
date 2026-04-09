const DotUsage = () => {
  return (
    <>
      <div className="usage">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3>
                <b>Where is DotNet Full Stack Development Used?</b>
              </h3>
            </div>
            <div className="col-12">
              <p>
                DotNet Full Stack Developers are highly versatile professionals,
                making them valuable across multiple industries. Their ability to
                handle both front-end and back-end development allows them to
                contribute to a wide range of applications.
              </p>
            </div>
          </div>

          <div className="row">
            {/* Left Accordion */}
            <div className="col-12 col-sm-6">
              <div className="accordion" id="accordionLeft">
                {[
                  {
                    id: "one",
                    title: "💻 Web Development",
                    text:
                      "Develop dynamic and responsive websites by handling both user interface design and server-side functionality."
                  },
                  {
                    id: "two",
                    title: "🛒 E-Commerce Platforms",
                    text:
                      "Build and manage online shopping systems with secure payment integration, inventory management, and smooth user experience."
                  },
                  {
                    id: "three",
                    title: "📱 Social Media Platforms",
                    text:
                      "Create scalable and interactive social networking applications with secure and efficient backend systems."
                  },
                  {
                    id: "four",
                    title: "💰 FinTech",
                    text:
                      "Develop secure financial applications such as online banking, payment gateways, and digital wallet systems."
                  },
                  {
                    id: "five",
                    title: "💉 HealthTech",
                    text:
                      "Build healthcare solutions including telemedicine apps, patient portals, and health management systems."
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
                      data-bs-parent="#accordionLeft"
                    >
                      <div className="accordion-body">{item.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Accordion */}
            <div className="col-12 col-sm-6">
              <div className="accordion" id="accordionRight">
                {[
                  {
                    id: "six",
                    title: "🏢 Enterprise Applications",
                    text:
                      "Develop large-scale business applications including dashboards, portals, and internal management systems."
                  },
                  {
                    id: "seven",
                    title: "🚀 Startups",
                    text:
                      "Support startups by building complete applications quickly, handling both front-end and back-end development."
                  },
                  {
                    id: "eight",
                    title: "📲 Mobile Applications",
                    text:
                      "Develop backend services and APIs for mobile apps, and support hybrid app development using modern frameworks."
                  },
                  {
                    id: "nine",
                    title: "🎮 Gaming Industry",
                    text:
                      "Work on backend systems for gaming platforms, including game logic, player data, and multiplayer features."
                  },
                  {
                    id: "ten",
                    title: "☁ Cloud Applications",
                    text:
                      "Build and deploy scalable applications on cloud platforms, ensuring performance, security, and reliability."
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
      </div>

      <style>
        {`
        .usage {
          background: #f4f7fa;
          padding: 50px 0;
        }

        .usage .accordion-item {
          margin-top: 10px;
          border-left: 3px solid #fd910d;
          overflow: hidden;
          border-radius: 6px;
        }

        .usage h3 {
          font-size: 26px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 30px;
          color: #fd910d;
          line-height: 32px;
        }

        .usage p {
          text-align: center;
          margin-bottom: 20px;
        }
        `}
      </style>
    </>
  );
};

export default DotUsage;