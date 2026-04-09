import digiImg from "./free.webp";


function Adons() {
  return (
    <>
      {/* Includes Section */}
      <div className="includes">
        <div className="container">
          <div className="row">
            <div className="col-12">
          <div className="col-12">
  <h3>Digital Marketing Course Highlights</h3>
</div>
</div>

<div className="row mt-4">
  <div className="col-sm-4 mb-3">120+ Hours of Professional Training</div>
  <div className="col-sm-4 mb-3">Practical Hands-On Learning</div>
  <div className="col-sm-4 mb-3">Real-Time Industry Projects</div>
  <div className="col-sm-4 mb-3">Flexible Batch Timings</div>
  <div className="col-sm-4 mb-3">One-on-One Doubt Support</div>
  <div className="col-sm-4 mb-3">Placement & Career Assistance</div>
</div>
</div>
</div>
      </div>


      {/* Add-ons Section */}
      <div className="digi">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h4>
                
                Add-ons
              </h4>
              <p>
                Most of the IT Jobs in the industry expect the following add-on skills.
                Hence, we offer these skills-set as <b>FREE</b> courses to ease your learning.
              </p>


              <ul className="addon_list">
                <li>Resume Preparation</li>
                <li>Mock Interviews</li>
              </ul>
            </div>
          </div>
        </div>
      </div>


      <style>{`
        .includes {
          padding: 50px 0;
        }


        .includes h3,
        .digi h4 {
          color: #fd901d;
          font-weight:600;
          font-size:26px;
        }


        .includes .col-sm-4 {
          background: #fff;
          padding: 12px;
          border-left: 3px solid #fd901d;
          box-shadow: 0 4px 8px #e8e8e8;
        }


        .digi {
          padding: 50px 0;
        }


        .addon_list {
          list-style: none;
          padding: 0;
          margin-top: 20px;
        }


        .addon_list li {
          display: inline-block;
          margin-right: 15px;
          padding: 10px 20px;
          border: 1px solid #ccc;
          border-left: 3px solid #fd901d;
          font-weight: 600;
          box-shadow: 0 4px 8px #e8e8e8;
        }
      `}</style>
    </>
  );
}


export default Adons; 