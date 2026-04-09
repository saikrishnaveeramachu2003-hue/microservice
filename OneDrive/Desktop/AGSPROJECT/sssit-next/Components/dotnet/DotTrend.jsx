export default function DotTrend() {
  return (
    <>
      <div className="market-trend">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3>
                <b>Market Trends for DotNet Full Stack Developers</b>
              </h3>

              <ul className="keypoints">
                <li>
                  <span>High Demand for Full Stack Developers</span>
                  <br />
                  Professionals with both front-end and back-end expertise are highly valued for their ability to handle complete application development efficiently.
                </li>

                <li>
                  <span>Growth of Web & Mobile Applications</span>
                  <br />
                  The increasing demand for scalable web and mobile applications is driving the need for skilled full stack developers.
                </li>

                <li>
                  <span>Expansion of Startups & Tech Companies</span>
                  <br />
                  Startups prefer full stack developers for their versatility, allowing faster development with smaller teams.
                </li>

                <li>
                  <span>Remote Work & Freelancing Opportunities</span>
                  <br />
                  With the rise of remote work, developers now have access to global job opportunities and freelance projects.
                </li>

                <li>
                  <span>Growing Importance of Cloud Technologies</span>
                  <br />
                  Knowledge of cloud platforms like AWS, Azure, and GCP, along with tools like Docker and Kubernetes, is becoming essential.
                </li>

                <li>
                  <span>Continuous Evolution of Technologies</span>
                  <br />
                  Staying updated with modern frameworks such as React, Angular, and backend technologies is key for career growth.
                </li>

                <li>
                  <span>Diverse Career Opportunities</span>
                  <br />
                  Opportunities exist across industries like finance, healthcare, e-commerce, and more due to digital transformation.
                </li>

                <li>
                  <span>Attractive Salaries & Career Growth</span>
                  <br />
                  Full stack developers enjoy competitive salaries and strong long-term career prospects.
                </li>

                <li>
                  <span>Scope for Specialization</span>
                  <br />
                  Developers can further specialize in areas like frontend, backend, or cloud technologies to enhance their expertise.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
        .market-trend {
          background: #fff;
          padding: 50px 0;
        }

        .market-trend h3 {
          font-size: 26px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 30px;
          color: #fd910d;
          line-height: 32px;
        }

        .market-trend span {
          color: #fd910d;
          font-weight: 600;
        }

        .market-trend li {
          margin-bottom: 20px;
        }
        `}
      </style>
    </>
  );
}