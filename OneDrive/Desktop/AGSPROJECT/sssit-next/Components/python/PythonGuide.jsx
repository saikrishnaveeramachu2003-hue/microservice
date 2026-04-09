const PythonGuide = () => {
  return (
    <>
    <div className="guide">
      <div className="container">
        <h3 className="text-center mb-4">
          <b>Complete Learning Path for Full Stack Development with Python</b>
        </h3>

       <div className="accordion" id="faqAccordion">
  <AccordionItem
    parent="faqAccordion"
    id="One"
    title="1. What is Python?"
    body={
      <p>
         Python is a widely used, open-source programming language created by Guido van Rossum. Recognized for its readability and flexibility, it supports multiple paradigms such as object-oriented, procedural, and functional programming. Its versatility makes it suitable for applications ranging from web development and data science to machine learning and automation.

      </p>
    }
  />

  <AccordionItem
    parent="faqAccordion"
    id="two"
    title="2. What constitutes Python's core components?"
    body={
      <ul>
        <li>
          <b>Python Interpreter: </b>Executes Python code line by line, making
          it a dynamically typed and easy-to-debug language.
        </li>
        <li>
          <b>Standard Library: </b> A vast collection of pre-built modules for
          file I/O, networking, database access, web services, math operations,
          and more.
        </li>
        <li>
          <b>Third-Party Libraries: </b>Thousands of packages are available via
          PyPI (Python Package Index) to extend Python's capabilities.
        </li>
        <li>
          <b>Integrated Frameworks: </b>Django and Flask for web development,
          and Pandas or NumPy for data analysis.
        </li>
      </ul>
    }
  />

  <AccordionItem
    parent="faqAccordion"
    id="three"
    title="3. Which programming languages are supported by Python?"
    body={
      <>
        <p>Python supports multiple paradigms, including: </p>
        <p>
          <b>Object-Oriented Programming (OOP)</b> for modular and reusable
          code.
        </p>
        <p>
          <b>Functional Programming </b>with features like lambda functions,
          map/reduce, and list comprehensions.
        </p>
        <p>
          <b>Procedural Programming </b>for straightforward scripting and
          automation tasks.
        </p>
      </>
    }
  />

  <AccordionItem
    parent="faqAccordion"
    id="four"
    title="4. What distinguishes Python 2 from Python 3?"
    body={
      <ul>
        <li>
          <b>Python 2: </b>The legacy version, no longer maintained after 2020.
        </li>
        <li>
          <b>Python 3: </b> Modern and actively supported, with enhanced syntax,
          libraries, and performance improvements.
        </li>
        <li>Python 3 is the recommended version for all new projects.</li>
      </ul>
    }
  />

  <AccordionItem
    parent="faqAccordion"
    id="five"
    title="5.What can I build using Python?"
    body={
      <ul>
        <li>
          <b>Web Applications: </b>Built using frameworks like Django, Flask, or
          FastAPI.
        </li>
        <li>
          <b>Data Science and Machine Learning: </b>Utilizing libraries such as
          Pandas, NumPy, Matplotlib, Scikit-learn, and TensorFlow.
        </li>
        <li>
          <b>Desktop Applications: </b> Developed using Tkinter, PyQt, or Kivy.
        </li>
        <li>
          <b>Mobile Applications: </b>Built with Kivy or BeeWare.
        </li>
        <li>
          <b>Game Development: </b>Using libraries like Pygame or engines like
          Unity with Python integrations.
        </li>
        <li>
          <b>IoT and Hardware Programming: </b>Facilitated with MicroPython or
          Raspberry Pi.
        </li>
      </ul>
    }
  />

  <AccordionItem
    parent="faqAccordion"
    id="six"
    title="6. Which tools are frequently utilized with Python?"
    body={
      <ul>
        <li>
          <b>IDEs:</b>PyCharm: A powerful IDE for Python, with built-in
          debugging and testing tools.
        </li>
        <li>
          <b>Command-Line Tools: </b>pip: For managing Python packages.
        </li>
        <li>
          <b>Jupyter Notebooks: </b>Interactive coding environment for data
          science and research.
        </li>
      </ul>
    }
  />

  <AccordionItem
    parent="faqAccordion"
    id="seven"
    title="7. What advantages does Python offer?"
    body={
      <ul>
        <li>
          <b>Ease of Learning: </b>Simple and clean syntax makes Python
          beginner-friendly.
        </li>
        <li>
          <b>Versatility: Supports a wide range of applications, from web to
          AI.</b>
        </li>
        <li>
          <b>Cross-Platform: </b>Code runs seamlessly on Windows, macOS, Linux,
          and even embedded systems.
        </li>
        <li>
          <b>Rich Ecosystem: </b>Thousands of libraries and frameworks available
          for various domains.
        </li>
        <li>
          <b>Active Community: </b>A large global community ensures continuous
          updates, support, and resources.
        </li>
        <li>
          <b>High Productivity: </b>Quick prototyping and fewer lines of code
          compared to other languages.
        </li>
      </ul>
    }
  />
</div>
      </div>
    </div>

    <style>
      {`
      /* Main section */
.guide {
    padding: 50px 0;
    width: 100%;
    box-sizing: border-box;
}

/* Container spacing */
.guide .container-fluid {
    width: 100%;
    padding: 20px;
    box-sizing: border-box;
}

/* Heading style */
.guide h3 {
    font-size: 26px;
    font-weight:600;
    text-align: center;
    margin-bottom: 30px;
    color: #fd901d;
    line-height: 28px;
    font-family: 'Quicksand', sans-serif;
}

/* Accordion spacing */
.guide .accordion-item {
    margin-top: 10px;
    border-left: 2px solid #004aad;
    overflow: hidden;
    border-radius: 4px;
}

/* Remove default header margin */
.guide .accordion-header {
    margin-bottom: 0;
}

/* Accordion button */
.guide .accordion-button {
    font-size: 14.5px;
    color: #fff;
}

/* Remove bold from accordion questions */
.guide .accordion-button,
.guide .accordion-button b {
    font-weight: 400 !important; /* normal */
}


/* Active accordion */
.guide .accordion-button:not(.collapsed) {
    background-color: #e3f2fd;
    color: #fd901d;
    box-shadow: none;
}

/* Bold text inside accordion */
.guide .accordion-item b {
    font-weight: bolder;
}

/* Highlight text inside body */
.guide .accordion-collapse b {
    color: #fd901d;
}

.guide .accordion-item {
    border-top: none ;
}

/* Accordion body */
.guide .accordion-body {
    font-size: 14px;
    line-height: 22px;
    font-family: 'Quicksand', sans-serif;
}

/* List spacing */
.guide .accordion-body ul {
    padding-left: 18px;
}

.guide .accordion-body li {
    margin-bottom: 6px;
}

/* Mobile responsiveness */
@media (max-width: 768px) {
    .guide {
        padding: 30px 10px;
    }

    .guide h3 {
        font-size: 26px;
        line-height: 24px;
    }
}

      `}
    </style>
    </>
  );
};

const AccordionItem = ({ parent, id, title, body }) => (
  <div className="accordion-item mb-2">
    <h2 className="accordion-header">
      <button
        className="accordion-button collapsed"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target={`#${id}`}
      >
        <b>{title}</b>
      </button>
    </h2>

    <div
      id={id}
      className="accordion-collapse collapse"
      data-bs-parent={`#${parent}`}
    >
      <div className="accordion-body">{body}</div>
    </div>
  </div>
);

export default PythonGuide;