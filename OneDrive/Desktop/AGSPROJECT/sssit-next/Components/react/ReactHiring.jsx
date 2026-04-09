"use client";

const ReactHiring = () => {
  const industries = [
    [
      "Information Technology (IT) & Software Development",
      "Capgemini, Cognizant, Atlassian, Zoho."
    ],
    [
      "Government & Public Services",
      "PwC, EY, IBM, public sector IT teams."
    ],
    [
      "E-Commerce & Retail",
      "Flipkart, Myntra, eBay, Target, Alibaba."
    ],
    [
      "Healthcare & HealthTech",
      "Medtronic, Siemens Healthineers, Practo, HealthifyMe."
    ],
    [
      "Real Estate & PropTech",
      "MagicBricks, 99acres, Compass, Trulia."
    ],
    [
      "Automotive & Mobility",
      "Rivian, Toyota, Ola Electric, Mahindra."
    ],
    [
      "Media & Entertainment",
      "Prime Video, Hotstar, Sony LIV, Spotify."
    ],
    [
      "Telecommunications & Connectivity",
      "Jio, Orange, BT Group, Deutsche Telekom."
    ]
  ];

  const rightColumn = [
    [
      "Artificial Intelligence & Machine Learning",
      "OpenAI, DeepMind, DataRobot, Hugging Face."
    ],
    [
      "Cloud Computing",
      "Microsoft Azure, AWS, Google Cloud, Oracle Cloud."
    ],
    [
      "Digital Marketing & AdTech",
      "HubSpot, Salesforce Marketing Cloud, Adobe Experience Cloud, Mailchimp."
    ],
    [
      "FoodTech & Delivery Platforms",
      "Zomato, Swiggy, DoorDash, Deliveroo."
    ],
    [
      "Smart Home & IoT",
      "Nest, Ring, Honeywell, SmartThings."
    ],
    [
      "Biotechnology & Life Sciences",
      "Genentech, Moderna, Illumina, Biocon."
    ],
    [
      "Augmented & Virtual Reality",
      "Meta (Oculus), HTC Vive, Niantic, Magic Leap."
    ],
    [
      "Space & Aerospace Technology",
      "SpaceX, Blue Origin, Boeing, Lockheed Martin."
    ]
  ];

  return (
    <>
      <div className="angular-hiring">
        <h2>Companies Hiring React Developers</h2>

        <div className="angular-grid">
          <div>
            {industries.map((item, i) => (
              <div className="angular-card bordered" key={i}>
                <b>{item[0]}:</b> {item[1]}
              </div>
            ))}
          </div>

          <div>
            {rightColumn.map((item, i) => (
              <div className="angular-card bordered" key={i}>
                <b>{item[0]}:</b> {item[1]}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .angular-hiring {
          background: #f5f7fb;
          padding: 60px 30px;
        }

        .angular-hiring h2 {
          text-align: center;
          color: #fd901d;
          font-weight: 600;
          margin-bottom: 40px;
          font-size: 26px;
        }

        .angular-grid {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 40px;
        }

        .angular-card {
          background: #ffffff;
          padding: 10px 14px;
          border-radius: 5px;
          font-size: 13px;
          line-height: 1.5;
          margin-bottom: 12px;
        }

        .bordered {
          border-left: 4px solid #fd901d;
          border-right: 4px solid #fd901d;
        }

        .angular-card b {
          font-weight: 600;
          color: #000;
        }

        /* Mobile */
        @media (max-width: 768px) {
          .angular-hiring {
            padding: 40px 15px;
          }

          .angular-hiring h2 {
            font-size: 18px;
          }

          .angular-grid {
            grid-template-columns: 1fr;
            row-gap: 15px;
          }
        }
      `}</style>
    </>
  );
};

export default ReactHiring;