"use client";
import ADaddons from "./ADaddons";
import Coursecurriculum6 from "./Coursecurriculum6";
import Enquiry from "../Samall/Enquiry";
import Rating from "../Implementation/Rating";
function AwsDev() {
  return (
    <>

      <div className="page-title-banner1 ">
        <div className="container-fluid">
          <div className="row">
            <div className="banner col-12 text-center">
              <h1 className="head">Advanced AWS and DevOps Course in Hyderabad</h1>
              <p className="head-tagline">
                100% Job-Oriented Training by Industry Experts with Guaranteed Internship and Placement Assistance!
              </p>
            </div>
           
          </div>
        </div>
      </div>
      
       {/* ======= Rating Strip ======= */}
    <Rating/>

    <div className="Training py-5">
  <div className="container">
    
    {/* Heading */}
    <div className="row mb-3">
      <div className="col-12">
        <h5>AWS & DevOps</h5>
      </div>
    </div>

    {/* Description */}
    <div className="row">
  <div className="col-12">

    <p>
      Our <b>AWS and DevOps Course in Kukatpally & KPHB, Hyderabad</b> offers
      complete training from the basics to advanced cloud and automation
      concepts. The program focuses on practical learning through real-world
      projects, hands-on labs, and industry-relevant case studies that help
      students develop strong cloud infrastructure and DevOps skills.
    </p>

    <p>
      AGSIT Computer Education is recognized as one of the top AWS and DevOps
      training centers in Kukatpally, KPHB, and Hyderabad. Our experienced
      instructors provide professional training designed to meet current
      industry requirements. The course curriculum is structured to help
      learners build the technical expertise required for roles such as
      Cloud Engineer, DevOps Engineer, and Site Reliability Engineer.
    </p>

    <p>
      Amazon Web Services (AWS) is one of the most widely used cloud platforms
      in the world. It provides a wide range of cloud services including
      computing power, storage solutions, networking, and deployment tools.
      AWS supports different cloud models such as Infrastructure as a Service
      (IaaS), Platform as a Service (PaaS), and Software as a Service (SaaS).
    </p>

    <p>
      <b>Start Your Career in Cloud Computing and DevOps Technologies</b>
    </p>

    <p>
      Our AWS & DevOps training program is designed for beginners,
      developers, system administrators, and IT professionals who want to
      build a successful career in cloud technologies. Through hands-on
      practice, real-time projects, and expert guidance, students gain the
      knowledge and confidence required to work in modern cloud-based
      environments.
    </p>

  </div>
</div>
    

    {/* Why Choose */}
    <div className="row mt-4">
      <div className="col-12">
        <h5>Why Learn AWS & DevOps With Us?</h5>
      </div>
    </div>

    <div className="row">
  <div className="col-12">
    <ul className="ps-3">
      <li>Industry-Focused Training Program</li>
      <li>Complete Learning from Basics to Advanced Concepts</li>
      <li>Practical Learning with Real-Time Projects</li>
      <li>Flexible Training Modes (Classroom & Online Sessions)</li>
    </ul>

    <p className="mt-3">
      Whether you want to build a successful career in cloud computing or
      upgrade your existing IT skills, our AWS & DevOps training program is
      designed to help you achieve your professional goals. Start your journey
      with us and gain the knowledge and practical experience needed to work
      confidently with modern cloud technologies and DevOps practices.
    </p>
  </div>
</div>

  </div>
</div>

     <ADaddons/>
     <Coursecurriculum6/>
      <Enquiry/>
      

      <style>{`
        .banner{
        display: flex;
           flex-direction: column;
          justify-content: center; 
         align-items: center;   
           background: linear-gradient(135deg, #1e293b, #020617); 

        }
        
        .page-title-banner1{
        margin-top: 0 ;
        padding-bottom: 0 ;
        background-color: #FD8901d;
        }

        .head {
            text-align: left;
            margin-top: 100px;
            font-size: 25pt;
            color: gold;
            font-weight: bolder;
        }
            
        @media screen and (min-width: 50px) and (max-width: 767px) {
        .head{
            margin-top: 0 ;
            text-align: center ;
            font-size: 26px ;
        }
        }

        .head-tagline {
            color: white;
            text-align: left;
            margin-bottom: 100px;
        }

        /* Rating Strip */
        .rating-strip {
          background: #fff;
          padding: 20px 0;
          border-bottom: 1px solid #e5e5e5;
        }

        .rating-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 60px;
        }

        .rating-box {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .google-logo {
          width: 90px;
          height: 28px;
          object-fit: contain;
        }

        .fb-logo {
          height: 30px;
        }

        .jd-logo {
          height: 28px;
        }

        .rating-text {
          font-size: 18px;
          font-weight: 600;
          color: #FD901d;
        }

        .star {
          color: gold;
          font-size: 20px;
        }


        .java-sssit{
            height: 300px;
        }

        .img-fluid {
            max-width: 100%;
            
        }

        .Training h5{
        font-weight: 600;
        margin-bottom: 10px;
        color: #FD901d;
        font-size:26px;

        }

        .Training p {
        margin-top: 0;
        margin-bottom: 1rem;
        }

        .Training{
        background-color: #f4f7fa;
        padding: 50px 0;
        }

        .Training1 h3 {
          font-weight: bolder;
          text-align: center;
          margin-bottom: 30px;
          color: #FD901d;
        }

        .Training1 {
          padding: 50px 0;
        }

        .Training1 .batch-links {
          margin: 20px;
          display: inline-block;
          box-sizing: border-box;
        }

        .batch-links a {
          padding: 10px 20px;
          font-size: 12pt;
          color: #FD901d;
          background-color: transparent;
          text-decoration: none;
          border: 2px solid #FD901d;
          border-radius: 10px;
          text-align: center;
          transition: all .3s ease;
          box-shadow: 0 4px 6px #0000001a;
          font-weight: 700;
          display: block;
        }

        .view-batches {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 425px) {
          .view-batches {
            flex-direction: column; 
            align-items: center;   
          }

          .Training1 .batch-links {
            width: 90%;            
            margin: 10px 0;         
          }

          .batch-links a {
            font-size: 14pt;        
            padding: 12px;   
          }
        }
      `}</style>

    </>
  );
}

export default AwsDev;