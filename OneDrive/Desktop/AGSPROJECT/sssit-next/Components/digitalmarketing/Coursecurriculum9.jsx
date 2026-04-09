import { useState } from "react";


function CourseCurriculum9() {
  const [openIndex, setOpenIndex] = useState(0);


  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };


  return (
    <>
      {/* CONTAINER */}
      <div className="container">
        <div className="dm-curriculum">
          <h2>Digital Marketing Real Time Course Curriculum</h2>
          <p className="subtext">
            You will be exposed to the following Digital Marketing training
            content
          </p>


          {/* 1 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(0)}>
              <span className="icon">{openIndex === 0 ? "−" : "+"}</span>
              <span className="dm-title">
                Digital Marketing - Website Planning & Analysis
              </span>
            </div>


            {openIndex === 0 && (
              <div className="dm-body">
                <ul>
                  <li>
                    <b>Introduction</b>
                    <ul>
                      <li>Importance of Digital Presence for Businesses</li>
                    </ul>
                  </li>


                  <li>
                    <b>Website Planning & Analysis</b>
                    <ul>
                      <li>Goals behind creating a website</li>
                      <li>Website Development Trends</li>
                      <li>Content Management System</li>
                      <li>User Experience</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>


          {/* 2 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(1)}>
              <span className="icon">{openIndex === 1 ? "−" : "+"}</span>
              <span className="dm-title">
                SEO – Search Engine Optimization & Marketing
              </span>
            </div>


            {openIndex === 1 && (
              <div className="dm-body">
                <ul>
                  <li>
                    <b>Search Engine Optimization (SEO)</b>
                    <ul>
                      <li>Overview of SERP and SEO</li>
                      <li>Website Traffic</li>
                      <li>Meta Tags & Site Map</li>
                      <li>Keywords & Keyword Optimization</li>
                    </ul>
                  </li>


                  <li>
                    <b>Search Engine Marketing (SEM)</b>
                    <ul>
                      <li>Google AdWords</li>
                      <li>Pricing Models (CPC, CPM, CPA)</li>
                      <li>Remarketing and Its Importance</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>


          {/* 3 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(2)}>
              <span className="icon">{openIndex === 2 ? "−" : "+"}</span>
              <span className="dm-title">SMM – Social Media Marketing</span>
            </div>


            {openIndex === 2 && (
              <div className="dm-body">
                <ul>
                  <li>
                    <b>Web Analytics</b>
                    <ul>
                      <li>Google Analytics</li>
                      <li>Insights of Website Data</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>


          {/* 4 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(3)}>
              <span className="icon">{openIndex === 3 ? "−" : "+"}</span>
              <span className="dm-title">
                Content Marketing, Email & Mobile Marketing
              </span>
            </div>


            {openIndex === 3 && (
              <div className="dm-body">
                <ul>
                  <li>
                    <b>Content Marketing & Blogging</b>
                    <ul>
                      <li>Content Creation Techniques</li>
                    </ul>
                  </li>


                  <li>
                    <b>Email Marketing</b>
                    <ul>
                      <li>Managing Email Lists</li>
                      <li>How to Write Effective Emails</li>
                    </ul>
                  </li>


                  <li>
                    <b>Mobile Marketing</b>
                    <ul>
                      <li>Mobile Marketing Strategies</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>


          {/* 5 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(4)}>
              <span className="icon">{openIndex === 4 ? "−" : "+"}</span>
              <span className="dm-title">Marketing Management</span>
            </div>


            {openIndex === 4 && (
              <div className="dm-body">
                <ul>
                  <li>
                    <b>Online Reputation Management (ORM)</b>
                    <ul>
                      <li>
                        ORM Overview & Techniques for Resolving Negative
                        Conversations
                      </li>
                      <li>
                        Listening to Brand and Industry Conversations
                      </li>
                    </ul>
                  </li>


                  <li>
                    <b>Affiliate Marketing</b>
                    <ul>
                      <li>Amazon Affiliate Marketing Program</li>
                      <li>Developing an Affiliate Website</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>


          {/* 6 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(5)}>
              <span className="icon">{openIndex === 5 ? "−" : "+"}</span>
              <span className="dm-title">Case Studies</span>
            </div>


            {openIndex === 5 && (
              <div className="dm-body">
                <ul>
                  <li>
                    <b>Case Studies</b>
                    <ul>
                      <li>Case Study on Each Topic</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>


      {/* STYLES */}
      <style>{`
        .container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 30px;
        }


        .dm-curriculum {
          padding: 40px 0;
        }


        .dm-curriculum h2 {
          color: #fd9017;
          font-weight:600;
          margin-bottom: 8px;
          padding-left: 10px;
          font-size:26px;
        }


        .subtext {
          color: #555;
          margin-bottom: 25px;
          font-size: 14px;
          padding-left: 10px;
        }
.dm-item {
  padding: 14px 0;
}



        .dm-header {
          display: flex;
          align-items: center;
          cursor: pointer;
          font-weight: 600;
          color: #000;
        }


        .icon {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 2px solid #fd901d;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 14px;
          font-size: 18px;
          flex-shrink: 0;
        }


        .dm-title {
          font-size: 15px;
        }


        .dm-body {
          margin-left: 55px;
          margin-top: 10px;
          font-size: 14px;
          color: #333;
        }


        .dm-body ul {
          padding-left: 18px;
        }


        .dm-body ul ul {
          margin-top: 6px;
          padding-left: 18px;
        }
      `}</style>
    </>
  );
}


export default CourseCurriculum9;