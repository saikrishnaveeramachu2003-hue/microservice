"use client";
import React from "react";

export default function Companies() {
  const companiesData = [
    {
      title: "Tech Giants & Software Companies",
      items: ["Microsoft", "Amazon", "Facebook (Meta)", "Apple"],
    },
    {
      title: "Startups & Small Businesses",
      items: ["Startups", "Product-based Companies"],
    },
    {
      title: "Digital Agencies",
      items: ["Web Development Agencies", "Creative Agencies"],
    },
    {
      title: "E-Commerce Companies",
      items: ["Shopify", "eBay", "Walmart"],
    },
    {
      title: "FinTech Companies",
      items: ["PayPal", "Square", "Stripe"],
    },
    {
      title: "HealthTech Companies",
      items: ["Pfizer", "Cerner", "Epic Systems"],
    },
    {
      title: "Media & Entertainment Companies",
      items: ["Netflix", "Spotify", "Disney"],
    },
    {
      title: "Enterprise IT Companies",
      items: ["IBM", "TCS", "Oracle"],
    },
    {
      title: "Consulting Firms",
      items: ["Accenture", "Deloitte", "Capgemini"],
    },
    {
      title: "Non-Tech Companies",
      items: ["Retail & FMCG", "Manufacturing", "Automotive"],
    },
  ];

  return (
    <section className="companies-section">
      <div className="container">
        <h2 className="main-heading">
          What Companies Hire Python Full Stack Developers?
        </h2>

        {companiesData.map((section, index) => (
          <div key={index} className="company-card">
            <h3 className="section-title">
              {index + 1}. {section.title}
            </h3>

            <div className="company-tags">
              {section.items.map((item, i) => (
                <span key={i} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .companies-section {
          background: #f4f7fa;
          padding: 60px 20px;
        }

        .container {
          max-width: 1000px;
          margin: auto;
        }

        .main-heading {
          text-align: center;
          color:#004aad;
          margin-bottom: 40px;
          font-size:26px;
          font-weight:600;
          color: #fd901d;
        }

        .company-card {
          background: #fff;
          padding: 20px;
          margin-bottom: 20px;
          border-radius: 10px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease;
        }

        .company-card:hover {
          transform: translateY(-3px);
        }

        .section-title {
          font-size: 18px;
          margin-bottom: 15px;
          color: #333;
          font-weight: 600;
        }

        .company-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .tag {
          padding: 6px 14px;
          border-radius: 20px;
          background: #e3f2fd;
          color: #fd901d;
          font-size: 14px;
          font-weight: 500;
          border: 1px solid #bbdefb;
          transition: all 0.3s ease;
        }

        .tag:hover {
          background: #fd901d;
          color: #fff;
        }

        /* MOBILE */
        @media (max-width: 768px) {
          .main-heading {
            font-size: 26px;
          }

          .section-title {
            font-size: 16px;
          }

          .tag {
            font-size: 14px;
            padding: 5px 12px;
          }
        }
      `}</style>
    </section>
  );
}