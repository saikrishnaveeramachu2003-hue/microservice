"use client";

export default function ReactOverview() {
  return (
    <>
      <div className="client_slider">

        {/* ===== Overview Section ===== */}
        <div className="overview">
          <div className="container">

            <div className="row">
              <div className="col-12 text-center">
                <h3>
                  <b>
                    React Full Stack Developer Curriculum in Hyderabad,
                    Kukatpally &amp; KPHB at SSSIT Computer Education
                  </b>
                </h3>

                <p className="mt-2">
                  Enroll at AGS for Computer Education to begin your educational adventure right now!
                </p>

                <p>
                  Our cutting-edge <b>React Full Stack Development</b> course at{" "}
                  <b>AGS Computer Training</b> was created by seasoned business
                  experts. Our goal is to deliver top-notch instruction that gives
                  you the tools you need to succeed in the technology industry.
                </p>

                <p>
                  Come and learn why we are regarded as Hyderabad's Best React Full
                  Stack Developer course!
                </p>
              </div>
            </div>

            {/* ===== SVG ===== */}
            <div className="row my-4">
              <div className="col-12 d-flex justify-content-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  width="200"
                  height="200"
                >
                  <path fill="#8526fe" d="M30.5,22V3.5c0-0.553-0.447-1-1-1h-27c-0.553,0-1,0.447-1,1V22H30.5z" />
                  <path fill="#a9fff5" d="M2,6V3.5C2,2.947,1.947,3,2.5,3h27C30.053,3,30,2.947,30,3.5V6H2z" />
                  <rect width="28" height="1" x="2" y="3" fill="#8526fe" />
                  <circle cx="7.5" cy="4.5" r=".5" fill="#ad59d4" />
                  <circle cx="5.5" cy="4.5" r=".5" fill="#ad59d4" />
                  <circle cx="3.5" cy="4.5" r=".5" fill="#ad59d4" />
                  <rect width="28" height="1" x="2" y="7" fill="#8526fe" />
                  <rect width="28" height="12" x="2" y="8" fill="#f2f5f5" />
                  <path fill="#ad59d4" d="M4,11h10c0.55,0,1-0.45,1-1s-0.45-1-1-1H4c-0.55,0-1,0.45-1,1S3.45,11,4,11z"/>
                  <path fill="#ad59d4" d="M4,14h7c0.55,0,1-0.45,1-1s-0.45-1-1-1H4c-0.55,0-1,0.45-1,1S3.45,14,4,14z"/>
                  <rect x="4" y="15" width="9" height="4" fill="#a9fff5" />
                  <path fill="#ad59d4" d="M17,11h11c0.55,0,1-0.45,1-1s-0.45-1-1-1H17c-0.55,0-1,0.45-1,1S16.45,11,17,11z"/>
                  <path fill="#ad59d4" d="M17,14h10c0.55,0,1-0.45,1-1s-0.45-1-1-1H17c-0.55,0-1,0.45-1,1S16.45,14,17,14z"/>
                </svg>
              </div>
            </div>

            {/* ===== Benefits ===== */}
            <div className="row">
              <div className="col-12 points">
                <p className="text-center">
                  What you’ll Gain by the End of the React Full Stack Developer Training
                </p>

                <ul className="course-benefits">
                 <li><strong>Hands-On Practice:</strong> Build confidence with projects and case studies.</li>
                 <li><strong>Safe & Secure Apps:</strong> Learn how to protect users with authentication systems.</li>
                 <li><strong>Cloud Skills:</strong> Deploy apps using Docker and Kubernetes.</li>
                 <li><strong>All-in-One Learning:</strong> Cover everything you need for React Full Stack success.</li>
                 <li><strong>Full Coverage:</strong> From HTML basics to advanced APIs.</li>
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* ===== Education Section ===== */}
        <div className="education">
          <div className="container">

            <div className="row">
              <div className="col-12">
                <h3 className="text-center">
                  <b>Why AGS Computer Education?</b>
                </h3>
                <ul>
                  <li><strong>Industry Experts:</strong> Trainers with hands-on experience to guide your journey.</li>
                  <li><strong>Guaranteed Career Boost:</strong> Placement assistance backed by mock interviews and career prep.</li>
                 <li><strong>Flexible Learning:</strong> Online or offline — learn anytime, anywhere.</li>
                </ul>
              </div>
            </div>

            <div className="row mt-4">
              <div className="col-12 text-center">
                <p className="shadowed-text">
                  <b>Try a free demo session before enrolling!</b>
                </p>
                <p>
                  Register for the <strong>React Full Stack Development</strong> course at{" "}
                  <strong>AGS Computer Education</strong> and launch your tech career today.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>

      <style jsx>{`
        .overview {
          background: #f4f7fa;
          padding: 60px 15px;
        }

        .overview h3 {
          color: #fd901d;
          font-weight:600;
          margin-bottom: 20px;
          font-size:26px;
        }

        .overview p {
          text-align: justify;
          font-family: 'Quicksand', sans-serif;
        }

        .points p {
          font-weight: 600;
          text-align: center;
        }

        .course-benefits li {
          margin-top: 10px;
          text-align: justify;
        }

        .education {
          padding: 60px 15px;
        }

        .education h3 {
          color: #fd901d;
          font-weight:600;
          margin-bottom: 20px;
          font-size:26px;
        }

        .shadowed-text {
          color: #fd901d;
          font-weight: 900;
        }

        @media (max-width: 768px) {
          .overview,
          .education {
            padding: 40px 15px;
          }

          .overview h3,
          .education h3 {
            font-size: 18px;
          }
        }
      `}</style>
    </>
  );
}