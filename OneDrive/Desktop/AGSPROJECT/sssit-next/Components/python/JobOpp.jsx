export default function JobOpp(){
  return (
    <>
    <div className="client_sliderX">
    <div className="container">
  <div className="row">
    <div className="col-12 text-center mb-4">
      <h3>Job Opportunities for Full Stack Python Developers</h3>
    </div>
  </div>

  <div className="row">
    {/* Python Full Stack Developer */}
    <div className="col-12 col-sm-12 col-md-6 col-lg-4">
      <div className="job-card">
        <h4><i className="fas fa-layer-group job-icon fullstack-icon"></i> Python Full Stack Developer</h4>
        <p>
          With expertise in HTML, CSS, JavaScript (React, Angular, Vue.js), Node.js, Express, Python, Django, Flask, MongoDB, MySQL, APIs, Git, and cloud services, Python Full Stack Developers handle end-to-end web development. The average salary ranges from Rs. 4,00,000 to Rs. 8,00,000, depending on the employer, region, and experience level.
        </p>
      </div>
    </div>

    {/* Front-End Developer */}
    <div className="col-12 col-sm-12 col-md-6 col-lg-4">
      <div className="job-card">
        <h4><i className="fas fa-palette job-icon frontend-icon"></i> Front-End Developer</h4>
        <p>
          Specializes in the visual aspects of web development, focusing on creating user interfaces and ensuring responsiveness across all devices. Skilled in web design principles, HTML, CSS, JavaScript, React.js, Angular, Vue.js, and Bootstrap, they earn an average salary of Rs. 3,00,000 to Rs. 6,00,000.
        </p>
      </div>
    </div>

    {/* Back-End Developer */}
    <div className="col-12 col-sm-12 col-md-6 col-lg-4">
      <div className="job-card">
        <h4><i className="fas fa-server job-icon backend-icon"></i> Back-End Developer</h4>
        <p>
          Focuses on server-side development, building APIs, databases, and server logic. Proficient in Python, Django, Flask, Node.js, RESTful APIs, SQL, NoSQL (MongoDB), and server management, they earn an average of Rs. 4,00,000 to Rs. 8,00,000.
        </p>
      </div>
    </div>

    {/* Software Engineer */}
    <div className="col-12 col-sm-12 col-md-6 col-lg-4">
      <div className="job-card">
        <h4><i className="fas fa-code job-icon software-icon"></i> Software Engineer</h4>
        <p>
          Develops and maintains software applications, often specializing in a specific technology stack. Skilled in Python, C++, Java, frameworks, databases, and application development, they earn an average salary of Rs. 4,00,000 to Rs. 8,00,000.
        </p>
      </div>
    </div>

    {/* UI/UX Developer */}
    <div className="col-12 col-sm-12 col-md-6 col-lg-4">
      <div className="job-card">
        <h4><i className="fas fa-drafting-compass job-icon uiux-icon"></i> UI/UX Developer</h4>
        <p>
          Focuses on designing user interfaces and enhancing user experience (UX) in frontend applications. Proficient in HTML, CSS, JavaScript, UI/UX design principles, wireframes, prototypes, Adobe XD, and Sketch, they earn an average of Rs. 4,00,000 to Rs. 8,00,000.
        </p>
      </div>
    </div>

    {/* Application Developer */}
    <div className="col-12 col-sm-12 col-md-6 col-lg-4">
      <div className="job-card">
        <h4><i className="fas fa-mobile-alt job-icon app-icon"></i> Application Developer</h4>
        <p>
          Leverages Python expertise to create desktop or mobile applications with end-to-end solutions. Proficient in React Native, Swift, Kotlin, Python, Django, Flask, APIs, and iOS/Android development, earning an average of Rs. 4,00,000 to Rs. 8,00,000.
        </p>
      </div>
    </div>

    {/* Python Full Stack Freelance Developer */}
    <div className="col-12 col-sm-12 col-md-6 col-lg-4">
      <div className="job-card">
        <h4><i className="fas fa-laptop-house job-icon freelance-icon"></i> Python Full Stack Freelance Developer</h4>
        <p>
          Offers the flexibility of self-employment, choosing projects based on preferences. Requires skills in full-stack development, communication, and project management. Freelancers earn an average of Rs. 4,00,000 to Rs. 8,00,000 annually.
        </p>
      </div>
    </div>

    {/* Web Application Developer */}
    <div className="col-12 col-sm-12 col-md-6 col-lg-4">
      <div className="job-card">
        <h4><i className="fas fa-globe job-icon webapp-icon"></i> Web Application Developer</h4>
        <p>
          Builds web applications from scratch, handling both front-end and back-end components. Proficient in Python, Ruby, Django, Flask, React, HTML, CSS, JavaScript, and Node.js, with salaries ranging from Rs. 4,00,000 to Rs. 8,00,000.
        </p>
      </div>
    </div>

    {/* Cloud Developer */}
    <div className="col-12 col-sm-12 col-md-6 col-lg-4">
      <div className="job-card">
        <h4><i className="fas fa-cloud job-icon cloud-icon"></i> Cloud Developer</h4>
        <p>
          Develops and deploys cloud-based applications using platforms like AWS, Azure, or Google Cloud. Skilled in cloud security, serverless architecture, containerization, and APIs, earning between Rs. 6,00,000 to Rs. 12,00,000 annually.
        </p>
      </div>
    </div>
  </div>
</div>
  
    </div>

    <style>
      {`
          .client_sliderX{
    width: 100%;
    margin: 0;
    padding: 50px 0;
    box-sizing: border-box;

    background: #f4f7fa;
    font-family: Quicksand, sans-serif 
}
.client_sliderX h3{
    color: #FD901d;
    font-weight: 600;
    font-size: 26px;
}
.client_sliderX .job-card{
    background-color: #e3f2fd;
    border: 2px solid #FD901d;
    border-radius: 8px;
    padding: 15px;
    margin: 10px;
    box-shadow: 0 2px 5px #0000001a;
    text-align: left;
    width: auto;
    height: auto;

}
.client_sliderX .job-card h4{
    font-size: 1.2rem;
    margin-bottom: 10px;
    color: #FD901d;
    font-weight: 600;
    
}
.client_sliderX .job-card p{
    font-size: 0.9rem;
    color: #333;
    line-height: 1.5;
}

.fullstack-icon{
    color: #4caf50;
    margin-right: 8px;
}
.frontend-icon{
    color: #ff5722;
    margin-right: 8px;
}
.software-icon{
    color: #9c27b0;
    margin-right: 8px;
}
.uiux-icon{
    color: #ffc107;
    margin-right: 8px;
}
.app-icon{
    color: #4fa2cc;
    margin-right: 8px;
}
.freelance-icon {
    color: #ebf629;
    margin-right: 8px;
}
.cloud-icon {
    color: #11d6f0;
    margin-right: 8px;
}

/* @media (min-width:600px) {
    .job-card{
    background-color: #e3f2fd;
    border: 2px solid #004aad;
    border-radius: 8px;
    padding: 15px;
    margin: 10px;
    box-shadow: 0 2px 5px #0000001a;
    text-align: left;
    width: auto;
    height: auto;

}
} */




      `}
    </style>
    </>
  );
};