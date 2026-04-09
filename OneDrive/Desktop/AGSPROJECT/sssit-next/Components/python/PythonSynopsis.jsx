function PythonSynopsis() {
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
                 Unlock Your Future with Full Stack Development
                 Hyderabad, Kukatpally & KPHB at AGS Computer Education
                </b>
              </h3>
            </div>
          </div>
          <div className="box1 row">
            <div className="col-12">
              <p>
                “Kickstart your career with AGS Computer Education’s Python Full Stack Developer training in Hyderabad (Kukatpally & KPHB). Our industry-relevant curriculum covers frontend & backend development, databases, APIs, cloud deployment, and DevOps practices. With hands-on training, project-based learning, and placement support, you’ll gain job-ready skills to thrive in today’s tech industry.”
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
                 Unlock Career Growth with Python Full Stack works best.

                </b>
              </h3>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <p>
               At AGS Computer Education, we provide job-oriented Python Full Stack Developer training in Hyderabad (Kukatpally & KPHB). With hands-on projects, industry-relevant curriculum, and placement-ready skills, our program prepares you for global opportunities in web development, cloud, and SaaS applications.
              </p>
              <p>
             Become one of the most in-demand professionals in today’s tech industry by joining AGS Computer Education. Our Python Full Stack Developer program in Hyderabad (Kukatpally & KPHB) gives you the chance to learn directly from industry experts through a hands-on, project-based curriculum.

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
                   Available Learning Formats: Python Full Stack Developer Program at AGS Computer Education

                </b>
              </h3>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <p>
                 At AGS Computer Education, we offer both online and offline Python Full Stack Developer courses, giving you the flexibility to choose the mode that best fits your schedule and learning style.

              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-12 col-sm-6 mt-3">
              <div className="mode card">
                <h5>Online Classes</h5>
                <p>
                   No matter where you are, you can learn at your own pace with flexible timings that suit both students and professionals.

                </p>
                <p>
               - Learn through a blend of video lectures, real-time sessions, and practical resources.

                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 mt-3">
              <div className="mode card">
                <h5>Offline Classes</h5>
                <p>
                  Experience deeper engagement through in-person classroom training with expert guidance.

                </p>
                <p> Benefit from direct collaboration with peers and guidance from instructors
</p>
              </div>
            </div>
          </div>

          <div className="row mt-3">
            <div className="col-12">
              <p>
               Whether online or offline, you’ll receive the same comprehensive learning experience.

              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <style>
      {`
      .course-section{
    background: #fff;
    padding: 50px 0;
}
.course-section .container-fluid {
    width: 100%;
    padding: 20px;
    box-sizing: border-box;
}

.course-section h3 {
    font-size: 26px;
    font-weight:600;
    text-align: center;
    margin-bottom: 30px;
    color: #FD901d;
    line-height: 28px;
}

.course-section span{
    color: #fdd;
    font-weight: 600;
}

.course-section li{
    margin-bottom: 20px;
}

.box1{
    background-color: #f4f7fa;
    border-radius: 30px;
    padding: 30px;
    text-align: justify;
    box-shadow: 0 4px 10px #03030080;
}

.box2{
    background: #f4f7fa;
    padding: 50px 0;
    
}

.mode {
    background: #fff;
    border-radius: 10px;
    box-shadow: 0 4px 10px #0000001a;
    padding: 20px;
    text-align: center;
    transition: transform .3s ease, box-shadow .3s ease;
    border-top: 4px solid var(--logocolor);
    font-size: 12pt;
    border-top: 4px solid #fd901d;
}


@media (min-width: 769px) {
    .mode {
        height: 210px;
    }
}

/* For screens 1024px and up */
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

export default PythonSynopsis;