"use client";

export default function ReactJob() {
  return (
    <>
      <div className="job">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3 className="text-center">
                Why Choose Us for React Full Stack Developer Course in Hyderabad,
                Kukatpally &amp; KPHB
              </h3>
            </div>
          </div>

          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-3">
            <div className="col-12 col-sm">
              <div className="feature">
                <div className="feature-icon">👨‍🏫</div>
                <h5>Skilled Instructors</h5>
                <hr />
                <p style={{textAlign:"justify"}}>
                  Throughout your learning process, receive knowledgeable advice and mentorship from qualified professionals with more than 15 years of expertise in the field.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm">
              <div className="feature">
                <div className="feature-icon">💻</div>
                <h5>Practical Instruction</h5>
                <hr />
                <p style={{textAlign:"justify"}}>
                  Through real-world projects and case studies, we provide you with practical experience so you can put your knowledge to use and develop a solid portfolio.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm">
              <div className="feature">
                <div className="feature-icon">💼</div>
                <h5>Placement Assistance</h5>
                <hr />
                <p style={{textAlign:"justify"}}>
                  Our dedicated placement support team helps you with mock interviews, resume building, and career guidance, ensuring you're fully prepared to enter the job market.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm">
              <div className="feature">
                <div className="feature-icon">📚</div>
                <h5 style={{ fontSize: "10pt" }}>Industry-Relevant Curriculum</h5>
                <hr />
                <p style={{textAlign:"justify"}}>
                  Our curriculum is regularly updated to include the latest technologies, tools, and best practices, ensuring you stay ahead in the fast-evolving tech industry.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm">
              <div className="feature">
                <div className="feature-icon">🌍</div>
                <h5>Adaptable Learning Choices</h5>
                <hr />
                <p style={{textAlign:"justify"}}>
                  It is handy for both working professionals and students to choose between online and in-person classes,regularly updated to include the latest technologies
                </p>
              </div>
            </div>
          </div>

          <div className="row mt-3">
            <div className="below col-12">
              <p>
                Choose SSSIT Computer Education to kick-start your career with top-tier education, industry-relevant skills, and comprehensive placement support!
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .job {
          background-color: #f4f7fa;
          padding: 60px 15px;
        }

        .job h3 {
          font-family: 'Quicksand', sans-serif;
          color: #004aad;
          font-size:26px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 30px;
          line-height: 28px;
        }

        .feature {
          font-family: 'Quicksand', sans-serif;
          background-color: white;
          border-radius: 15px;
          padding: 12px;
          box-shadow: 0 6px 25px #0000001a;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          text-align: center;
          border: 1px solid #f0f0f0;
          margin-top: 10px;
        }

        .feature h5 {
          font-weight: 600;
          font-size: 11pt;
        }

        .feature p {
          font-size: 10pt;
          margin-top: 5px;
          text-align: start;
        }

        .feature-icon {
          font-size: 35px;
        }

        .below p {
          text-align: center;
          font-weight: 500;
        }

        /* Mobile */
        @media (max-width: 768px) {
          .job {
            padding: 40px 15px;
          }

          .job h3 {
            font-size: 18px;
          }

          .feature {
            padding: 15px;
          }
        }
      `}</style>
    </>
  );
}