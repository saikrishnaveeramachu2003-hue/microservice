import { useState } from "react";

export default function Coursecurriculum4() {
  const [openIndex, setOpenIndex] = useState(null);

  const Designing = (
    <ul type="square">
      <li>HTML & CSS</li>
        
          <li>Introduction to HTML
            <ul type="disc">
              <li>What is HTML?</li>
              <li>Role of HTML in Web Development</li>
              <li>HTML Editors and Development Environment Setup</li>
              <li>Basic HTML Document Structure</li>
              <li>The HTML, head, title, &amp; body tags</li>
              <li>HTML Document Structure</li>
              <li>HTML Elements and Tags</li>
              <li>Block-level vs Inline Elements</li>
              <li>HTML Attributes (Global and Element-specific Attributes)</li>
              <li>Void Elements</li>
            </ul>
          </li>
          <li>Text formatting
            <ul type="disc">
              <li>Heading tags and formatting tags</li>
              <li>Quotes: Blockquote and Inline Quotes</li>
              <li>Body Entities</li>
              <li>Lists: Ordered, Unordered and Datalist</li>
            </ul>
          </li>
          <li>Links and navigation
            <ul type="disc">
              <li>Creating Hyperlinks with &lt;a&gt;</li>
              <li>Linking to External and Internal Resources</li>
              <li>Email Links and Telephone Links</li>
              <li>Image Links</li>
              <li>Navigation Bars and Menus (with &lt;nav&gt;)</li>
            </ul>
          </li>
          <li>Images
            <ul type="disc">
              <li>Inserting Images with img tag</li>
              <li>Alt Attribute and Image Descriptions</li>
              <li>Mapping Image with different shapes</li>
              <li>Using (iframe) for External Content (e.g., YouTube)</li>
            </ul>
          </li>
          <li>Tables
            <ul type="disc">
              <li>Creating Tables: &lt;table&gt;, &lt;tr&gt;, &lt;td&gt;, &lt;th&gt;</li>
              <li>Table Headers, Footers, and Captions</li>
              <li>Colspan and Rowspan Attributes</li>
              <li>Table Accessibility Considerations</li>
            </ul>
          </li>
          <li>HTML5 semantic elements
            <ul type="disc">
              <li>The Role of Semantic HTML in Modern Development</li>
              <li>New Structural Elements in HTML5 (&lt;header&gt;, &lt;footer&gt;, &lt;main&gt;, &lt;aside&gt;)</li>
              <li>Using &lt;section&gt; and &lt;article&gt; for Content Segmentation</li>
              <li>Benefits for SEO and Accessibility</li>
            </ul>
          </li>
          <li>Forms and input handling
            <ul type="disc">
              <li>Form Structure: &lt;form&gt;, action, method</li>
              <li>Difference between Get and Post Method</li>
              <li>Common Input Types: Text, Password, Email, Number, Date, etc.</li>
              <li>Checkboxes, Radio Buttons, and Select Dropdowns</li>
              <li>Textarea and Submit Buttons</li>
              <li>Form Validation (Required Fields, Pattern Matching)</li>
              <li>Labeling Forms and Improving Accessibility</li>
            </ul>
          </li>
          <li>Multimedia
            <ul type="disc">
              <li>Intro to Multimedia and Formats of Video &amp; Audio</li>
              <li>Embedding Audio</li>
              <li>Embedding Video</li>
            </ul>
          </li>
          <li>Graphics
            <ul type="disc">
              <li>Difference between Canvas VS SVG</li>
              <li>Embedding External Stylesheets and JavaScript Files</li>
              <li>Inline SVG Graphics</li>
            </ul>
          </li>
          <li>HTML APIs
            <ul type="disc">
              <li>HTML Web APIs</li>
              <li>HTML Drag and Drop</li>
              <li>HTML Web Storages</li>
              <li>HTML Web Workers</li>
            </ul>
          </li>
          <li>Introduction to CSS
            <ul type="disc">
              <li>What is CSS?</li>
              <li>History and Evolution of CSS</li>
              <li>Advantages of CSS in web Development</li>
              <li>Types of CSS: Inline, Internal, External</li>
              <li>Basic CSS Syntax and Structure</li>
              <li>CSS Selectors: Element, ID, Class, Universal, Grouping</li>
            </ul>
          </li>
          <li>CSS box model
            <ul type="disc">
              <li>Understanding the Box Model</li>
              <li>Margins, Borders, Padding, and Content</li>
              <li>Box-sizing property</li>
            </ul>
          </li>
          <li>CSS selectors in depth
            <ul type="disc">
              <li>Attribute Selectors</li>
              <li>Pseudo-Classes and Pseudo-Elements</li>
              <li>Combinators: Descendant, Child, Adjacent, General Sibling</li>
            </ul>
          </li>
          <li>CSS layout techniques
            <ul type="disc">
              <li>Positioning: Static, Relative, Absolute, Fixed, Sticky</li>
              <li>Display Property: Block, Inline, Inline-Block, None</li>
              <li>Float and Clear</li>
              <li>CSS Flexbox and CSS Grid: Introduction and Key Properties</li>
            </ul>
          </li>
          <li>Typography in CSS
            <ul type="disc">
              <li>Font Properties: Font-Family, Font-Size, Font-Weight, Font-Style</li>
              <li>Text Properties: Text-Align, Text-Transform, Text-Decoration, Line-Height</li>
              <li>Using Web Fonts</li>
            </ul>
          </li>
          <li>Styling links and lists
            <ul type="disc">
              <li>Styling Hyperlinks: Link States</li>
              <li>Styling Ordered, Unordered, and Definition Lists</li>
            </ul>
          </li>
          <li>Colors, backgrounds, and borders
            <ul type="disc">
              <li>Color Models: RGB, RGBA, HEX, HSL, HSLA</li>
              <li>Background Properties: Background-Color, Background-Image, Background Position, Background-Repeat, Background-Attachment</li>
              <li>Border Properties: Border-Width, Border-Style, Border-Color, Border-Radius</li>
              <li>Gradients: Linear, Radial</li>
            </ul>
          </li>
          <li>CSS units and values
            <ul type="disc">
              <li>Absolute Units: px, pt, cm, mm</li>
              <li>Relative Units: em, rem, vw, vh, %, fr</li>
              <li>Calculations using the calc() function</li>
            </ul>
          </li>
          <li>CSS transitions and animations
            <ul type="disc">
              <li>CSS Transitions: Transition Properties, Timing Functions</li>
              <li>CSS Animations: Keyframes, Animation Properties</li>
            </ul>
          </li>
          <li>Responsive design with CSS
            <ul type="disc">
              <li>Media Queries: Breakpoints and Usage</li>
              <li>Viewport Meta Tag</li>
              <li>Responsive Units: %, vw, vh, rem, em</li>
              <li>Flexbox and Grid for Responsive Layouts</li>
            </ul>
          </li>
          <li>Advanced CSS features
            <ul type="disc">
              <li>CSS Grid Advanced Techniques: Grid Areas, Template Layouts</li>
              <li>Advanced Flexbox Layout Patterns</li>
              <li>CSS Shapes and Masks</li>
              <li>CSS Clip-Path Property</li>
              <li>CSS Filters: Blur, Grayscale, Drop Shadows, etc.</li>
              <li>Advanced Selectors (Nth-child, Nth-of-type)</li>
            </ul>
          </li>
          <li>Introduction to Bootstrap
            <ul type="disc">
              <li>Overview of Bootstrap</li>
              <li>History and evolution of Bootstrap</li>
              <li>Importance of responsive design in web development</li>
              <li>Installation and setup of Bootstrap (via CDN, npm, or manual download)</li>
              <li>File structure of Bootstrap</li>
            </ul>
          </li>
          <li>Bootstrap grid system
            <ul type="disc">
              <li>Understanding the Bootstrap grid system</li>
              <li>Grid layout and breakpoints</li>
              <li>Building responsive layouts with the grid system</li>
              <li>Understanding container, row, and column classes</li>
              <li>Nesting grids and offsetting columns</li>
            </ul>
          </li>
          <li>Typography and basic elements
            <ul type="disc">
              <li>Bootstrap’s typography system</li>
              <li>Headings, paragraphs, and text utilities</li>
              <li>Lists, blockquotes, and code elements</li>
              <li>Inline elements and contextual text classes</li>
            </ul>
          </li>
          <li>Bootstrap components
            <ul type="disc">
              <li>Overview of Bootstrap components</li>
              <li>Buttons and button groups</li>
              <li>Forms: Form controls, input groups, layout options, and validation</li>
              <li>Navigation: Navbar, navs, and tabs</li>
              <li>Dropdowns and modals</li>
              <li>Alerts, badges, and breadcrumbs</li>
              <li>Cards and media objects</li>
            </ul>
          </li>
          <li>Utilities and helpers
            <ul type="disc">
              <li>Utility classes in Bootstrap</li>
              <li>Margin, padding, and spacing utilities</li>
              <li>Display and visibility classes</li>
              <li>Sizing utilities for width, height, and viewport settings</li>
              <li>Flexbox utilities for alignment, distribution, and order</li>
              <li>Text alignment and font utilities</li>
              <li>Background and color utilities</li>
            </ul>
          </li>
          <li>Advanced components
            <ul type="disc">
              <li>Carousel and image sliders</li>
              <li>Collapse and accordions</li>
              <li>Tooltips and popovers</li>
              <li>Pagination and progress bars</li>
              <li>Scrollspy and sticky navigation</li>
            </ul>
          </li>
          <li>Bootstrap icons and customization
            <ul type="disc">
              <li>Introduction to Bootstrap Icons</li>
              <li>Adding and customizing Bootstrap Icons</li>
              <li>Customizing Bootstrap with Sass variables</li>
              <li>Overriding Bootstrap styles</li>
              <li>Creating custom themes with Bootstrap</li>
            </ul>
          </li>
        
      
    </ul>

  );

  const javascript = (
    <ul type="square">
<li>Intro to JavaScript</li>
<li>ECMA Standard</li>
<li>Different JavaScript Engines</li>
<li>Data Types & Operators</li>
<li>Control Statements & Loops</li>
<li>Displaying Pop up messages</li>
<li>Functions in JavaScript</li>
<li>Arrow Functions</li>
<li>Variable & Functions Hoisting</li>
<li>let, var & const</li>
<li>Objects in JavaScript</li>
<li>Different Types of Object creations</li>
<li>Creating classes using function</li>
<li>Prototype</li>
<li>Shallow copy & Deep copy</li>
<li>Arrays</li>
<li>Array functions - map, filter, reduce</li>
<li>Closures</li>
<li>Event handling</li>
<li>DOM Manipulation</li>
<li>Data Validations</li>
<li>Template literals</li>
<li>Spread Operator & Rest Parameters</li>
<li>Object & Array Destructuring</li>
<li>call, apply & bind</li>
<li>Callback functions</li>
<li>Promises</li>
<li>async and await</li>
<li>setTimeout, setInterval</li>
<li>Event looping</li>
<li>Browser API - Fetch API</li>
<li>Web Storages - Local Storage, Session Storage & Cookies</li>
</ul>
  );
  const typescript = (
    <ul type="square">

  <li>
  TypeScript
  <ul type="disc">
    <li>Intro to TypeScript</li>
    <li>Difference Between JavaScript & TypeScript</li>
    <li>Data Types & Variables</li>
    <li>Working with Classes</li>
    <li>Inheritance</li>
    <li>Working with Interfaces</li>
    <li>Generics</li>
    <li>Modules & Namespace</li>
  </ul>
</li>
    </ul>

  );

  const angular = (
    <ul type="square">

  <li>
  Angular
  <ul type="disc">
    <li>Intro to Angular</li>
    <li>Intro to SPA - Single Page Application</li>
    <li>Angular Application Bootstrapping Flow</li>
    <li>Data Bindings</li>
    <li>RouterModule and Routing</li>
    <li>Eager Loading and Lazy Loading</li>
    <li>Modules</li>
    <li>Component & Life Cycle</li>
    <li>Directives</li>
    <li>Services & Dependency Injection (DI)</li>
    <li>Pipes</li>
    <li>Data Sharing Between Components</li>
    <li>Route Parameter & Query Parameters</li>
    <li>Auth Guards</li>
    <li>Interceptors</li>
    <li>HttpClientModule & HttpClient</li>
    <li>Route Resolvers</li>
    <li>Creating Reusable Components</li>
    <li>Observables, Subjects & Types of Subjects</li>
    <li>RxJS Operators</li>
  </ul>
</li>


    </ul>
  );

  const versioncontrol = (
    <ul type="square">

  <li>
    <b>Version Control System</b>
    <ul type="disc">
      <li>Introduction to Version Control System</li>
      <li>Distributed vs Non-distributed VCS</li>
      <li>Alternatives to Git</li>
      <li>Cloud-based solutions (Github, Gitlab, BitBucket etc)</li>
    </ul>
  </li>

  <li>
    <b>Git</b>
    <ul type="disc">
      <li>Installing Git</li>
      <li>Common configurations</li>
      <li>GUI Tools</li>
      <li>Clone, Checkout, Working Tree, Staging Area</li>
      <li>Add, Commit, Push, Pull, Stash</li>
      <li>Working with Local Repository</li>
      <li>Working with Remote Repository</li>
      <li>Branching, Merging Branches</li>
      <li>Stashing Changes</li>
    </ul>
  </li>

    </ul>
  );

  const deployment = (
    <ul type="square">

      <li>
        <b>Project</b>
        <ul type="disc">
          <li>Introduction to Project</li>
          <li>DB Designing</li>
          <li>Writing API</li>
          <li>Front End App with React</li>
          <li>Integrating API</li>
          <li>Version Control System - GIT</li>
        </ul>
      </li>

    </ul>

  );


  const items = [
    {
      title: "Designing - HTML, CSS & Bootstrap",
      content: Designing,
    },
    {
      title: "Functional - Javascript, ES5 & ES6",
      content: javascript,
    },
    {
      title: "Typescript - Basics, Objects, OOPS, Modules",
      content: typescript,
    },
    {
      title: "Angular - Basics, Building Blocks, Routing, Services etc",
      content: angular,
    },
    {
      title: "Code Collaboration - Git, Github",
      content: versioncontrol,
    },
    {
      title: "Project - Live Project",
      content: deployment,
    },
  ];

  return (
    <div className=" row" style={{
        backgroundColor: "#f4f7fa",
        padding: "50px 0",
        width: "100%",


        
      }}>
        <style>
        {`
          .btn-class {
            background-color: #fd901d;
            color: white;
            font-weight: 700;
            border-color: #fd901d;
          }
        `}
      </style>

    <div className="col-12 col-sm-7"
      style={{
      }}
    >
      {/* Title */}
      <p style={{ fontSize: "11px", fontWeight: "22",  marginBottom: "15px" }}>
        <b>You will be exposed to the following Angular training content</b>
      </p>

      {/* Timeline */}
      <div style={{ position: "relative" }}>
        {/* Vertical Line */}
        <div
          style={{
            position: "absolute",
            left: "16px",
            top: "0",
            bottom: "0",
            width: "2px",
            backgroundColor: "#d1d5db",
          }}
        />

        {items.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              style={{
                marginBottom: "28px",
                position: "relative",
              }}
            >
              {/* Header Row */}
              <div
                onClick={() =>
                  setOpenIndex(isOpen ? null : index)
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                }}
              >
                {/* Plus / Minus Circle */}
                <div
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    border: "2px solid #fd901d",
                    color: "#fd901d",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                    fontWeight: "700",
                    backgroundColor: "#fff",
                    zIndex: 1,
                  }}
                >
                  {isOpen ? "−" : "+"}
                </div>

                {/* Title */}
                <span
                  style={{
                    marginLeft: "14px",
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#111827",
                  }}
                >
                  {item.title}
                </span>
              </div>

              {/* Content */}
              {isOpen && (
                <div
                  style={{
                    marginLeft: "8px",
                    marginTop: "8px",
                    fontSize: "14px",
                    color: "#374151",
                  }}
                >
                  {item.content}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
    
    
    
    
    </div>
  );
}