const AngularUsage = () => {

  const leftItems = [
    {
      id: "one",
      title: "🌐 Modern Web Applications",
      text:
        "Angular developers build fast and responsive web applications with interactive user interfaces using HTML, CSS, JavaScript, and TypeScript."
    },
    {
      id: "two",
      title: "🛍️ Online Shopping Systems",
      text:
        "Angular is commonly used to develop e-commerce platforms where developers create product listings, shopping carts, order tracking, and secure payment interfaces."
    },
    {
      id: "three",
      title: "📊 Business Management Dashboards",
      text:
        "Angular helps build enterprise dashboards and management systems that display analytics, reports, and business data in an interactive way."
    },
    {
      id: "four",
      title: "💳 Digital Banking Solutions",
      text:
        "Financial organizations use Angular to develop secure banking portals, payment applications, and financial management dashboards."
    },
    {
      id: "five",
      title: "🏥 Healthcare Management Systems",
      text:
        "Angular developers create healthcare platforms such as appointment booking systems, hospital dashboards, and patient management portals."
    }
  ];

  const rightItems = [
    {
      id: "six",
      title: "🏢 Enterprise Applications",
      text:
        "Angular is widely used for building enterprise-level applications such as dashboards, employee portals, and management systems."
    },
    {
      id: "seven",
      title: "🚀 Startup Products",
      text:
        "Startups often use Angular to quickly develop scalable web applications and launch digital products efficiently."
    },
    {
      id: "eight",
      title: "📱 Hybrid Mobile Applications",
      text:
        "Angular can be used with frameworks like Ionic to develop hybrid mobile applications that run on both Android and iOS platforms."
    },
    {
      id: "nine",
      title: "🎮 Online Gaming Platforms",
      text:
        "Angular helps build gaming dashboards, leaderboards, and interactive gaming interfaces with real-time data updates."
    },
    {
      id: "ten",
      title: "☁ Cloud-Based Applications",
      text:
        "Angular is often used to build cloud-connected applications with scalable architecture and real-time data communication."
    }
  ];

  return (
    <>
      <div className="usage">
        <div className="container">

          <div className="row">
            <div className="col-12">
              <h3>
                <b>Use Cases of Angular in Modern Applications</b>
              </h3>
            </div>

            <div className="col-12">
              <p>
                Angular Full Stack Developers are highly valued across various industries
                because they can handle both front-end and back-end development.
                They are commonly required in the following important sectors:
              </p>
            </div>
          </div>

          <div className="row">

            {/* Left Accordion */}
            <div className="col-12 col-sm-6">
              <div className="accordion" id="accordionLeft">

                {leftItems.map((item) => (
                  <div className="accordion-item" key={item.id}>
                    <h2 className="accordion-header" id={`heading-${item.id}`}>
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

                {rightItems.map((item) => (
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
        .usage{
          background:#f4f7fa;
          padding:50px 0;
        }

        .usage .accordion-item{
          margin-top:10px;
          border-left:2px solid #fd901d;
          border-radius:4px;
        }

        .usage h3{
          font-size:26px;
          font-weight:700;
          text-align:center;
          margin-bottom:30px;
          color:#fd901d;
       
        }
        `}
      </style>
    </>
  );
};

export default AngularUsage;