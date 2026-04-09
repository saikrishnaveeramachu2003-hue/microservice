function DotSynopsis() {
  return (
    <>
      <div className="synopsis">
        {/* Course Synopsis */}
        <div className="course-section">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h3>
                  <b>
                    Course Overview for DotNet Full Stack Developer Training in
                    Hyderabad, Kukatpally & KPHB
                  </b>
                </h3>
              </div>
            </div>

            <div className="box1 row">
              <div className="col-12">
                <p>
                  This comprehensive DotNet Full Stack Developer training program is designed to help you build a successful career in software development. The course focuses on both theoretical knowledge and hands-on practice to ensure a complete learning experience.
                </p>
                <p>
                  With real-time projects, practical sessions, and placement-focused training, you gain the confidence and skills needed to enter the IT industry and grow professionally.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="box2 course-section">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h3>
                  <b>
                    Key Features of DotNet Full Stack Developer Course
                  </b>
                </h3>
              </div>
            </div>

            <div className="row">
              <div className="col-12">
                <p>
                  The curriculum is regularly updated to include the latest technologies, tools, and industry best practices, ensuring you stay ahead in the competitive job market.
                </p>
                <p>
                  Learn from experienced professionals and gain in-demand skills that make you a valuable candidate in today’s tech industry.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Training Modes */}
        <div className="course-section">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h3>
                  <b>
                    Training Modes Available
                  </b>
                </h3>
              </div>
            </div>

            <div className="row">
              <div className="col-12">
                <p>
                  Choose a learning mode that fits your schedule and preferences. Both options provide the same high-quality training experience:
                </p>
              </div>
            </div>

            <div className="row">
              <div className="col-12 col-sm-6 mt-3">
                <div className="mode card">
                  <h5>Online Classes</h5>
                  <p>
                    Learn from anywhere with flexible schedules suitable for students and working professionals.
                  </p>
                  <p>
                    Access live sessions, recorded classes, and interactive learning materials.
                  </p>
                </div>
              </div>

              <div className="col-12 col-sm-6 mt-3">
                <div className="mode card">
                  <h5>Offline Classes</h5>
                  <p>
                    Experience in-person training with direct interaction and hands-on guidance.
                  </p>
                  <p>
                    Collaborate with peers and get real-time support from trainers.
                  </p>
                </div>
              </div>
            </div>

            <div className="row mt-3">
              <div className="col-12">
                <p>
                  Both online and offline modes are designed to deliver the same level of quality, ensuring a consistent learning experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
        .course-section {
          background: #fff;
          padding: 50px 0;
        }

        .course-section h3 {
          font-size: 26px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 30px;
          color: #fd910d;
          line-height: 32px;
        }

        .box1 {
          background-color: #f4f7fa;
          border-radius: 20px;
          padding: 30px;
          text-align: justify;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        .box2 {
          background: #f4f7fa;
          padding: 50px 0;
        }

        .mode {
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          padding: 20px;
          text-align: center;
          transition: transform .3s ease, box-shadow .3s ease;
          border-top: 4px solid #fd910d;
          font-size: 14px;
        }

        .mode:hover {
          transform: translateY(-5px);
        }

        @media (min-width: 769px) {
          .mode {
            height: 210px;
          }
        }

        @media (min-width: 1024px) {
          .mode {
            height: 180px;
          }
        }
        `}
      </style>
    </>
  );
}

export default DotSynopsis;