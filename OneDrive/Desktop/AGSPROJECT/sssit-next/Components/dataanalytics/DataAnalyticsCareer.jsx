const DataAnalystCareer = () => {
  return (
    <>
      <div className="analyst">
        <div className="container">
          <div className="row">
            {/* Left Column */}
            <div className="col-12 col-sm-6">
              <br />
              <h3>
                <b>Career Opportunities After the Course</b>
              </h3>
              <ol type="disc" className="mt-3">
                <li>Data Analyst</li>
                <li>Business Intelligence Analyst</li>
                <li>Data Visualization Specialist</li>
                <li>Reporting Analyst</li>
                <li>Marketing Analyst</li>
                <li>Operations Analyst</li>
              </ol>
            </div>

            {/* Right Column */}
            <div className="col-12 col-sm-6">
              <br />
              <h3>
                <b>Industries Hiring Data Analysts</b>
              </h3>
              <ul className="aaa mt-3">
                <li>📈 Information Technology</li>
                <li>💰 Banking &amp; Finance</li>
                <li>🏥 Healthcare &amp; Pharma</li>
                <li>🛒 E-Commerce &amp; Retail</li>
                <li>📊 Consulting &amp; Research</li>
                <li>🚚 Logistics &amp; Supply Chain</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          .analyst {
            background: #fff;
            padding: 50px 0;
          }

          .analyst h3 {
            color: #fd901d;
            font-size:26px;
            font-weight:600;
          }

          .analyst ul {
            list-style: none;
            
          }

          .analyst li {
            padding:6px;
        }
        `}
      </style>
    </>
  );
};

export default DataAnalystCareer;