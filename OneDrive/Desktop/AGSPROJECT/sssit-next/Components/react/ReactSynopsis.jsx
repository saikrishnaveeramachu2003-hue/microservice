"use client";

function ReactSynopsis() {
  return (
    <>
      <div className="synopsis">

        {/* ===== Course Synopsis ===== */}
        <div className="course-section">
          <div className="container">
            <div className="row mb-4">
              <div className="col-12 text-center">
                <h3>
                  <b>
                    Turn your passion for coding into a career with React in Hyderabad,
                    Kukatpally &amp; KPHB at SSSIT Computer Education
                  </b>
                </h3>
              </div>
            </div>

            <div className="row box1">
              <div className="col-12">
                <p>
                  At <b>AGS Computer Education</b>, we offer a comprehensive
                  React Developer course in Hyderabad, Kukatpally &amp; KPHB
                  Kick-start your career with our placement assistance and mock interview training. This React Developer course is perfect for Java enthusiasts looking to expand their skills. Join our offline React Full Stack Developer program in Hyderabad for an engaging, practical learning journey.
                  Join <b>AGS  Computer Education</b> and take the first step
                  toward a successful career in the tech industry!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Features ===== */}
        <div className="course-section box2">
          <div className="container">
            <div className="row mb-4">
              <div className="col-12 text-center">
                <h3>
                  <b>
                    Unlock the essential skills every React developer needs in Hyderabad,
                    Kukatpally &amp; KPHB
                  </b>
                </h3>
              </div>
            </div>

            <div className="row">
              <div className="col-12">
                <p>
                  At <b>AGS Computer Education</b>, we understand that technology
                  Technology is always advancing, and we continuously refine our curriculum to reflect the latest tools, frameworks, and industry best practices. Our goal is to equip aspiring developers with the expertise and confidence they need to thrive in a competitive tech landscape.
                </p>
                <p>
                  Join us to launch your career in React Development. Learn directly from industry experts and gain the skills that make you stand out in today’s competitive job market. Together, we’ll shape your future success.



                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Training Modes ===== */}
        <div className="course-section">
          <div className="container">
            <div className="row mb-4">
              <div className="col-12 text-center">
                <h3>
                  <b>
                    Training Modes of React Developer Course Available in
                    Hyderabad, Kukatpally &amp; KPHB at AGS Computer Education
                  </b>
                </h3>
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-12">
                <p>
                  At <b>AGS Computer Education</b>, we offer both Online and
                 We offer offline React Developer courses, giving you the freedom to select the learning mode that aligns best with your schedule and personal preferences.
                </p>
              </div>
            </div>

            <div className="row">
              <div className="col-12 col-md-6 mb-3">
                <div className="mode card">
                  <h5>Online Classes</h5>
                  <p>
                    Learn from anywhere with flexible timings that suit students
                    and working professionals.
                  </p>
                  <p>
                    Access live sessions, recorded lectures, and interactive
                    resources.
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 mb-3">
                <div className="mode card">
                  <h5>Offline Classes</h5>
                  <p>
                    Attend hands-on, in-person sessions at our campus for a more
                    immersive learning experience.
                  </p>
                  <p>
                    Enjoy direct interaction with trainers and peers.
                  </p>
                </div>
              </div>
            </div>

            <div className="row mt-3">
              <div className="col-12">
                <p>
                  Both options provide the same high-quality curriculum and
                  training, so you can pick the one that works best for you!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .course-section {
          background: #fff;
          padding: 50px 0;
          font-family: 'Quicksand', sans-serif;
        }

        .course-section h3 {
          font-size: 26px;
          font-weight: 600;
          color: #fd901d;
          line-height: 28px;
        }

        .course-section p {
          text-align: justify;
        }

        .box1 {
          background-color: #f4f7fa;
          border-radius: 30px;
          padding: 30px;
          box-shadow: 0 4px 10px #03030080;
        }

        .box2 {
          background: #f4f7fa;
        }

        .mode {
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 4px 10px #0000001a;
          padding: 25px;
          text-align: center;
          border-top: 4px solid #004aad;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .mode h5 {
          color: #fd901d;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .mode:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 15px #00000033;
        }

        @media (min-width: 768px) {
          .mode {
            height: 190px;
          }
        }
      `}</style>
    </>
  );
}

export default ReactSynopsis;