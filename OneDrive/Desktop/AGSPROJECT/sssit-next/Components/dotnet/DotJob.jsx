export default function DotJob() {
  return (
    <>
      <div className="job">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3 className="text-center">
                Why Choose This DotNet Full Stack Developer Course in Hyderabad,
                Kukatpally & KPHB
              </h3>
            </div>
          </div>

          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-3">
            <div className="col-12 col-sm">
              <div className="feature">
                <div className="feature-icon">👨‍🏫</div>
                <h5>Expert Trainers</h5>
                <hr />
                <p>
                  Learn from experienced professionals with 15+ years of industry expertise, providing guidance and mentorship throughout your journey.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm">
              <div className="feature">
                <div className="feature-icon">💻</div>
                <h5>Hands-on Learning</h5>
                <hr />
                <p>
                  Gain practical experience through real-time projects and case studies to build a strong portfolio.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm">
              <div className="feature">
                <div className="feature-icon">💼</div>
                <h5>Placement Support</h5>
                <hr />
                <p>
                  Get assistance with resume building, mock interviews, and career guidance to help you confidently enter the job market.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm">
              <div className="feature">
                <div className="feature-icon">📚</div>
                <h5>Industry-Focused Curriculum</h5>
                <hr />
                <p>
                  Learn the latest technologies and best practices with a regularly updated curriculum aligned to industry needs.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm">
              <div className="feature">
                <div className="feature-icon">🌍</div>
                <h5>Flexible Learning Options</h5>
                <hr />
                <p>
                  Choose between online and offline training modes that fit your schedule and learning preferences.
                </p>
              </div>
            </div>
          </div>

          <div className="row mt-3">
            <div className="below col-12">
              <p>
                Build your career with industry-relevant skills, practical experience, and complete support to achieve your professional goals.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
        .job {
          background-color: #f4f7fa;
          padding: 50px 0;
        }

        .job h3 {
          color: #fd910d;
          font-size: 26px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 30px;
          line-height: 32px;
        }

        .feature {
          background-color: #fff;
          border-radius: 15px;
          padding: 15px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          text-align: center;
          border: 1px solid #eee;
          height: 100%;
        }

        .feature:hover {
          transform: translateY(-5px);
        }

        .feature h5 {
          font-weight: 600;
          font-size: 12pt;
        }

        .feature p {
          font-size: 10pt;
          margin-top: 5px;
          text-align: justify;
        }

        .feature-icon {
          font-size: 35px;
        }

        .below p {
          text-align: center;
          font-size: 15px;
        }

        @media (max-width: 768px) {
          .feature {
            margin-top: 10px;
          }
        }
        `}
      </style>
    </>
  );
}