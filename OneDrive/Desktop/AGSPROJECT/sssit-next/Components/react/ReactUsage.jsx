"use client";

const ReactUsage = () => {
  return (
    <>
      <div className="usage">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3>
                <b>React Developer Opportunities</b>
              </h3>
            </div>
            <div className="col-12">
              <p>
                React developers play a crucial role in building dynamic web
                interfaces, mobile applications, and enterprise solutions.
                Organizations in sectors such as e-commerce, social media, SaaS
                platforms, fintech, healthcare, and education technology highly
                value React expertise, making these developers especially sought
                after in today’s job market.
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
                      "React developers build dynamic, interactive websites and applications, handling both front-end design (HTML, CSS, JavaScript) and user interface functionality."
                  },
                  {
                    id: "two",
                    title: "🛒 E-Commerce Solutions",
                    text:
                      "They design and manage online retail systems, integrating user-friendly shopping experiences with secure back-end processes for orders and inventory."
                  },
                  {
                    id: "three",
                    title: "📱 Social Media Applications",
                    text:
                      "React developers create scalable, secure, and engaging social platforms, ensuring smooth user experiences and robust server-side architecture."
                  },
                  {
                    id: "four",
                    title: "💰 FinTech Platforms",
                    text:
                      "They contribute to financial apps, payment gateways, investment tools, and online banking systems, focusing on secure transactions and reliable user interfaces."
                  },
                  {
                    id: "five",
                    title: "💉 Healthcare Technology",
                    text:
                      "React developers build patient portals, electronic health record systems, and telemedicine platforms with secure data handling and real-time communication."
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
                      "React developers design and implement enterprise-level solutions, including dashboards, portals, and workflow management tools tailored to business needs."
                  },
                  {
                    id: "seven",
                    title: "🚀 Startup Ecosystem",
                    text:
                      "React developers are highly valued in startups, where small teams rely on their ability to handle multiple aspects of development. Their versatility helps launch projects quickly and efficiently."
                  },
                  {
                    id: "eight",
                    title: "📲 Mobile Applications",
                    text:
                      "React developers contribute to mobile app development by enhancing front-end user experiences and integrating back-end systems. Using frameworks like React Native, they build cross-platform apps with speed and efficiency."
                  },
                  {
                    id: "nine",
                    title: "🎮 Gaming Solutions",
                    text:
                      "In the gaming industry, React developers ensure seamless integration between user interfaces and server-side features such as player databases, game logic, and multiplayer functionality."
                  },
                  {
                    id: "ten",
                    title: "☁ Cloud-Based Applications",
                    text:
                      "As businesses migrate to the cloud, React developers design secure, scalable, and high-performing applications optimized for diverse cloud environments."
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

        <style jsx>{`
          .usage {
            background: #f4f7fa;
            padding: 50px 0;
          }

          .usage .accordion-item {
            margin-top: 10px;
            border-left: 2px solid #fd901d;
            overflow: hidden;
            border-radius: 4px;
          }

          .usage h3 {
            font-size: 26px;
            font-weight: 600;
            text-align: center;
            margin-bottom: 30px;
            color: #fd901d;
            line-height: 28px;
            font-family: 'Quicksand', sans-serif;
          }
        `}</style>
      </div>
    </>
  );
};

export default ReactUsage;