
import React from 'react'; 

const AngularHiring = React.memo(() => { 
  const leftColumn = [
    ["Information Technology (IT) and Software Development",
      "IT services firms (e.g., Accenture, Infosys, TCS), SaaS companies, tech consultancies."],
    ["Government and Public Sector",
      "Government IT departments, contractors like Deloitte and IBM."],
    ["E-Commerce and Retail",
      "Amazon, Shopify, Flipkart, Walmart, Zalando."],
    ["Healthcare and HealthTech",
      "Cerner, Epic Systems, Practo, Philips Healthcare."],
    ["Real Estate and PropTech",
      "Zillow, Redfin, Realtor.com, Opendoor."],
    ["Automotive",
      "Tesla, Ford, General Motors, BMW."],
    ["Media and Entertainment",
      "Netflix, YouTube, Hulu, Disney+, Spotify."],
    ["Telecommunications",
      "Verizon, AT&T, Vodafone, T-Mobile."]
  ];

  const rightColumn = [
    ["Financial Technology (FinTech)",
      "PayPal, Square, Stripe, Goldman Sachs, Wealthsimple."],
    ["Education Technology (EdTech)",
      "Coursera, Udemy, BYJU’s, Khan Academy, Duolingo."],
    ["Logistics and Supply Chain",
      "FedEx, DHL, Maersk, UPS."],
    ["Gaming",
      "Epic Games, Unity, Blizzard Entertainment."],
    ["Hospitality and Travel",
      "Expedia, Booking.com, TripAdvisor, Airbnb."],
    ["Energy and Utilities",
      "Siemens, GE Energy, Shell, BP."],
    ["Cybersecurity",
      "CrowdStrike, Palo Alto Networks, FireEye."],
    ["Blockchain and Cryptocurrency",
      "Coinbase, Binance, ConsenSys, Chainalysis."]
  ];

  return (
    <>
     
        <title>Companies Hiring Angular Developers | Top Industries and Firms</title>
        <meta name="description" content="Explore top companies hiring Angular developers across IT, FinTech, EdTech, healthcare, and more. Includes lists of leading firms like Google, Amazon, and Tesla for career opportunities." />
        <meta name="keywords" content="Companies Hiring Angular Developers, Angular Jobs, IT Firms Hiring Angular, FinTech Angular Developers, EdTech Angular Careers" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.yoursite.com/angular-hiring" /> {/* Replace with actual URL */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Companies Hiring Angular Developers",
            "description": "List of industries and companies actively hiring Angular developers.",
            "numberOfItems": leftColumn.length + rightColumn.length,
            "itemListElement": [
              ...leftColumn.map((item, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "name": item[0],
                "description": item[1]
              })),
              ...rightColumn.map((item, index) => ({
                "@type": "ListItem",
                "position": leftColumn.length + index + 1,
                "name": item[0],
                "description": item[1]
              }))
            ]
          })}
        </script>
     

      <section className="angular-hiring" aria-labelledby="angular-hiring-title">
        <h2 id="angular-hiring-title">Companies Hiring Angular Developers</h2>

        <div className="angular-grid">
          <div>
            {leftColumn.map((item, i) => (
              <article className="angular-card bordered" key={i}>
                <strong>{item[0]}:</strong> {item[1]}
              </article>
            ))}
          </div>

          <div>
            {rightColumn.map((item, i) => (
              <article className="angular-card bordered" key={i}>
                <strong>{item[0]}:</strong> {item[1]}
              </article>
            ))}
          </div>
        </div>
      </section>

      <style>
        {`
        .angular-hiring {
          background: #f5f7fb;
          padding: 60px 30px;
        }

        .angular-hiring h2 {
          text-align: center;
          color: #FD901d;
          font-weight: 600;
          margin-bottom: 40px;
          font-size:26px;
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
          line-height: 1.4;        
          margin-bottom: 12px;     
        }

        /* BLUE BORDER ON BOTH SIDES */
        .bordered {
          border-left: 4px solid #FD901d;
          border-right: 4px solid #FD901d;
        }

        .angular-card strong {
          font-weight: 600;
          color: #000;
        }

        @media (max-width: 768px) {
          .angular-grid {
            grid-template-columns: 1fr;
          }
        }
        `}
      </style>
    </>
  );
});

export default AngularHiring;