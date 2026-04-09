import { useState } from "react";

export default function CurseCurriculum3() {
  const [openIndex, setOpenIndex] = useState(null);

  const clientSideContent = (
    <ul type="square">
      <li><b>HTML & CSS</b></li>
        
          <li><b>Introduction to HTML</b>
            <ul type="disc">
              <li>What is HTML?</li>
<li>Role of HTML in Web Development</li>
<li>HTML Editors and Development Environment Setup</li>
<li>Basic HTML Document Structure</li>
<li>The HTML, head, title, & body tags</li>
            </ul>
          </li>
          <li><b>HTML Document Structure</b>
            <ul type="disc">
            <li>HTML Elements and Tags</li>
<li>Block-level vs Inline Elements</li>
<li>HTML Attributes (Global and Element-specific Attributes)</li>
<li>Void Elements</li>

            </ul>
          </li>
          <li><b>Text Formatting</b>
            <ul type="disc">
              <li>Heading tags and formatting tags</li>
<li>Quotes: Blockquote and Inline Quotes</li>
<li>Body Entities</li>
<li>Lists: Ordered, Unordered and Datalist</li>

            </ul>
          </li>
          <li><b>Links and Navigation</b>
            <ul type="disc">
             <li>Creating Hyperlinks with &lt;a&gt;</li>
<li>Linking to External and Internal Resources</li>
<li>Email Links and Telephone Links</li>
<li>Image Links</li>
<li>Navigation Bars and Menus (with &lt;nav&gt;)</li>
            </ul>
</li>

<li><b>Images</b>
            <ul type="disc">
             <li>Inserting Images with img tag</li>
<li>Alt Attribute and Image Descriptions</li>
<li>Mapping Image with different shapes</li>
<li>Using (iframe) for External Content (e.g., YouTube)</li>

            </ul>
</li>


          <li><b>Tables</b>
            <ul type="disc">
              <li>Creating Tables: &lt;table&gt;, &lt;tr&gt;, &lt;td&gt;, &lt;th&gt;</li>
              <li>Table Headers, Footers, and Captions</li>
              <li>Colspan and Rowspan Attributes</li>
              <li>Table Accessibility Considerations</li>
            </ul>
          </li>
          <li><b>HTML5 semantic elements</b>
            <ul type="disc">
              <li>The Role of Semantic HTML in Modern Development</li>
              <li>New Structural Elements in HTML5 (&lt;header&gt;, &lt;footer&gt;, &lt;main&gt;, &lt;aside&gt;)</li>
              <li>Using &lt;section&gt; and &lt;article&gt; for Content Segmentation</li>
              <li>Benefits for SEO and Accessibility</li>
            </ul>
          </li>
          <li><b>Forms and input handling</b>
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
          <li><b>Multimedia</b>
            <ul type="disc">
              <li>Intro to Multimedia and Formats of Video &amp; Audio</li>
              <li>Embedding Audio</li>
              <li>Embedding Video</li>
            </ul>
          </li>
          <li><b>Graphics</b>
            <ul type="disc">
              <li>Difference between Canvas VS SVG</li>
              <li>Embedding External Stylesheets and JavaScript Files</li>
              <li>Inline SVG Graphics</li>
            </ul>
          </li>
          <li><b>HTML APIs</b>
            <ul type="disc">
              <li>HTML Web APIs</li>
              <li>HTML Drag and Drop</li>
              <li>HTML Web Storages</li>
              <li>HTML Web Workers</li>
            </ul>
          </li>
          <li><b>Introduction to CSS</b>
            <ul type="disc">
              <li>What is CSS?</li>
              <li>History and Evolution of CSS</li>
              <li>Advantages of CSS in web Development</li>
              <li>Types of CSS: Inline, Internal, External</li>
              <li>Basic CSS Syntax and Structure</li>
              <li>CSS Selectors: Element, ID, Class, Universal, Grouping</li>
            </ul>
          </li>
          <li><b>CSS box model</b>
            <ul type="disc">
              <li>Understanding the Box Model</li>
              <li>Margins, Borders, Padding, and Content</li>
              <li>Box-sizing property</li>
            </ul>
          </li>
          <li><b>CSS selectors in depth</b>
            <ul type="disc">
              <li>Attribute Selectors</li>
              <li>Pseudo-Classes and Pseudo-Elements</li>
              <li>Combinators: Descendant, Child, Adjacent, General Sibling</li>
            </ul>
          </li>
          <li><b>CSS layout techniques</b>
            <ul type="disc">
              <li>Positioning: Static, Relative, Absolute, Fixed, Sticky</li>
              <li>Display Property: Block, Inline, Inline-Block, None</li>
              <li>Float and Clear</li>
              <li>CSS Flexbox and CSS Grid: Introduction and Key Properties</li>
            </ul>
          </li>
          <li><b>Typography in CSS</b>
            <ul type="disc">
              <li>Font Properties: Font-Family, Font-Size, Font-Weight, Font-Style</li>
              <li>Text Properties: Text-Align, Text-Transform, Text-Decoration, Line-Height</li>
              <li>Using Web Fonts</li>
            </ul>
          </li>
          <li><b>Styling links and lists</b>
            <ul type="disc">
              <li>Styling Hyperlinks: Link States</li>
              <li>Styling Ordered, Unordered, and Definition Lists</li>
            </ul>
          </li>
          <li><b>Colors, backgrounds, and borders</b>
            <ul type="disc">
              <li>Color Models: RGB, RGBA, HEX, HSL, HSLA</li>
              <li>Background Properties: Background-Color, Background-Image, Background Position, Background-Repeat, Background-Attachment</li>
              <li>Border Properties: Border-Width, Border-Style, Border-Color, Border-Radius</li>
              <li>Gradients: Linear, Radial</li>
            </ul>
          </li>
          <li><b>CSS units and values</b>
            <ul type="disc">
              <li>Absolute Units: px, pt, cm, mm</li>
              <li>Relative Units: em, rem, vw, vh, %, fr</li>
              <li>Calculations using the calc() function</li>
            </ul>
          </li>
          <li><b>CSS transitions and animations</b>
            <ul type="disc">
              <li>CSS Transitions: Transition Properties, Timing Functions</li>
              <li>CSS Animations: Keyframes, Animation Properties</li>
            </ul>
          </li>
          <li><b>Responsive design with CSS</b>
            <ul type="disc">
              <li>Media Queries: Breakpoints and Usage</li>
              <li>Viewport Meta Tag</li>
              <li>Responsive Units: %, vw, vh, rem, em</li>
              <li>Flexbox and Grid for Responsive Layouts</li>
            </ul>
          </li>
          <li><b>Advanced CSS features</b>
            <ul type="disc">
              <li>CSS Grid Advanced Techniques: Grid Areas, Template Layouts</li>
              <li>Advanced Flexbox Layout Patterns</li>
              <li>CSS Shapes and Masks</li>
              <li>CSS Clip-Path Property</li>
              <li>CSS Filters: Blur, Grayscale, Drop Shadows, etc.</li>
              <li>Advanced Selectors (Nth-child, Nth-of-type)</li>
            </ul>
          </li>
          <li><b>Introduction to Bootstrap</b>
            <ul type="disc">
              <li>Overview of Bootstrap</li>
              <li>History and evolution of Bootstrap</li>
              <li>Importance of responsive design in web development</li>
              <li>Installation and setup of Bootstrap (via CDN, npm, or manual download)</li>
              <li>File structure of Bootstrap</li>
            </ul>
          </li>
          <li><b>Bootstrap grid system</b>
            <ul type="disc">
              <li>Understanding the Bootstrap grid system</li>
              <li>Grid layout and breakpoints</li>
              <li>Building responsive layouts with the grid system</li>
              <li>Understanding container, row, and column classes</li>
              <li>Nesting grids and offsetting columns</li>
            </ul>
          </li>
          <li><b>Typography and basic elements</b>
            <ul type="disc">
              <li>Bootstrap’s typography system</li>
              <li>Headings, paragraphs, and text utilities</li>
              <li>Lists, blockquotes, and code elements</li>
              <li>Inline elements and contextual text classes</li>
            </ul>
          </li>
          <li><b>Bootstrap components</b>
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
          <li><b>Utilities and helpers</b>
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
          <li><b>Advanced components</b>
            <ul type="disc">
              <li>Carousel and image sliders</li>
              <li>Collapse and accordions</li>
              <li>Tooltips and popovers</li>
              <li>Pagination and progress bars</li>
              <li>Scrollspy and sticky navigation</li>
            </ul>
          </li>
          <li><b>Bootstrap icons and customization</b>
            <ul type="disc">
              <li>Introduction to Bootstrap Icons</li>
              <li>Adding and customizing Bootstrap Icons</li>
              <li>Customizing Bootstrap with Sass variables</li>
              <li>Overriding Bootstrap styles</li>
              <li>Creating custom themes with Bootstrap</li>
            </ul>
          </li>
          <li><b>JavaScript</b>
            <ul type="disc">
              <li>Intro to JavaScript</li>
              <li>ECMA Standard</li>
              <li>Different JavaScript Engines</li>
              <li>Data Types &amp; Operators</li>
              <li>Control Statements &amp; Loops</li>
              <li>Displaying Pop up messages</li>
              <li>Functions in JavaScript</li>
              <li>Arrow Functions</li>
              <li>Variable &amp; Functions Hoisting</li>
              <li>let, var &amp; const</li>
              <li>Objects in JavaScript</li>
              <li>Different Types of Object creations</li>
              <li>Creating classes using function</li>
              <li>Prototype</li>
              <li>Shallow copy &amp; Deep copy</li>
              <li>Arrays</li>
              <li>Array functions - map, filter, reduce....</li>
              <li>Closures</li>
              <li>Event handling</li>
              <li>DOM Manipulation</li>
              <li>Data Validations</li>
              <li>Template literals</li>
              <li>Spread Operator &amp; Rest Parameters</li>
              <li>Object &amp; Array Destructuring</li>
              <li>call, apply &amp; bind</li>
              <li>Call back functions</li>
              <li>Promises</li>
              <li>async and await</li>
              <li>setTimeout, setInterval</li>
              <li>Event looping</li>
              <li>Browser API - Fetch API</li>
              <li>Web Storages - Local, Session Storages &amp; Cookies</li>
            </ul>
          </li>
          <li><b>TypeScript</b>
            <ul type="disc">
              <li>Intro to TypeScript</li>
              <li>Diff. Between JavaScript &amp; TypeScript</li>
              <li>Data Types &amp; Variables</li>
              <li>Working with classes</li>
              <li>Inheritance</li>
              <li>Working with Interfaces</li>
              <li>Generics</li>
              <li>Modules &amp; Namespace</li>
            </ul>
          </li>

          <li><b>Angular</b>
            <ul type="disc">
              <li>Intro to Angular</li>
<li>Intro to SPA - Single Page Application</li>
<li>Angular application bootstrapping flow</li>
<li>Data Bindings</li>
<li>RouterModule and Routing</li>
<li>Eager Loading and Lazy Loading</li>
<li>Modules</li>
<li>Component & Life Cycle</li>
<li>Directives</li>
<li>Services & DI</li>
<li>Pipes</li>
<li>Data Sharing between components</li>
<li>Route Parameter & Query Parameters</li>
<li>Auth Guards</li>
<li>Interceptors</li>
<li>HttpClientModule & HttpClient</li>
<li>Route Resolvers</li>
<li>Creating Reusable components</li>
<li>Observables, Subjects & Types of Subjects</li>
<li>RxJS Operators</li>

            </ul>
          </li>      
    </ul>

  );

  const javasyllabus = (
    <ul type="square">

        <li>
          <b>C#.Net</b>
          <ul type="disc">
            <li>Introduction to .Net Framework</li>
<li>Differences Between .Net Framework & .Net Core</li>
<li>Deep drive of CLR, FCL</li>
<li>Introduction to C#</li>
<li>Basics of Visual Studio</li>
<li>Versions in C#</li>
<li>Data Types & Operators</li>
<li>Static & Instance Methods</li>
<li>Class & Objects</li>
<li>Method with ref, out, default & nullable parameters</li>
<li>Control Statements</li>
<li>Control Looping Statements</li>
<li>Branching Statement</li>
<li>Arrays, Multidimensional Array, Jogged Array</li>
<li>Constructor & Destructor</li>
<li>Method Overloading</li>
<li>Inheritance</li>
<li>Abstract class and Methods</li>
<li>Interfaces</li>
<li>Boxing and UnBoxing</li>
<li>Delegates & Types of Delegates</li>
<li>Properties</li>
<li>Exception Handling</li>
<li>Working with Strings</li>
<li>Working with DateTime</li>
<li>Nullable, Ananymous, var & Dynamic Types</li>
<li>Constants & Readonly</li>
<li>Partial, Namespaces</li>
<li>Creating Libraries</li>
<li>ArrayList, List, LinkedList, SortedList</li>
<li>Stack, Queue</li>
<li>Dictionary, HashTable</li>
<li>Tuple & Value Tuple</li>
<li>Multi Threading</li>
<li>Working with FileSystem using System.IO</li>

          </ul>
        </li>

        <li>
          <b>ADO.Net</b>
          <ul type="disc">
            <li>Introduction to ADO.Net</li>
<li>Deep drive of .Net Framework Data Providers</li>
<li>OLEDB Data Provider</li>
<li>SQL Data Provider</li>
<li>Connection, Command, DataAdapter, DataReader</li>
<li>DataSet & DataTable</li>
<li>CRUD Operations using ADO.Net</li>
<li>Executing Stored Procedure</li>

          </ul>
        </li>

        <li>
          <b>LINQ</b>
          <ul type="disc">
            <li>Introduction to LINQ</li>
<li>Diff. Between SQL & LINQ</li>
<li>LINQ Query Syntax</li>
<li>LINQ Method Syntax</li>
<li>Lambda Expression in LINQ</li>
<li>let, into keywords</li>
<li>Standard Query Operators</li>
<li>Clauses - Select, Where, OfType, OrderBy, ThenBy, GroupBy, ToLookup</li>
<li>Join, GroupJoin</li>
<li>All, Any, Contains</li>
<li>Aggregate - Sum, Min, Max, Count, Average</li>
<li>ElementAt, ElementAtOrDefault</li>
<li>First, FirstOrDefault</li>
<li>Last, LastOrDefault</li>
<li>Single, SingleOrDefault</li>
<li>Default, DefaultIfEmpty</li>
<li>SequenceEqual, Concat</li>
<li>Empty, Range, Repeat</li>
<li>Distinct, Except, Intersect, Union</li>
<li>Skip, SkipWhile</li>
<li>Take, TakeWhile</li>
          </ul>
        </li>

        <li>
          <b>Entity Framework (ORM)</b>
          <ul type="disc">
            <li>Introduction to EF Core</li>
<li>Entities, Context</li>
<li>CodeFirst Approach</li>
<li>DBFirst Approach</li>
<li>Tracking objects in Context</li>
<li>Invoking Stored Procdures</li>
<li>Creating Userdefined Context</li>
<li>Generic Repository</li>

          </ul>
        </li>

        <li>
          <b>ASP.Net</b>
          <ul type="disc">
            <li>Introduction to ASP.Net Core</li>
<li>Razor Views</li>
<li>WebForms - Code Behind</li>
<li>Model View Controller Architecture</li>
<li>RestFul Services using WebAPI</li>
<li>HttpStatus Codes</li>
<li>Creating Custom Responses</li>
<li>AutoMapper & AutoWrapper</li>
<li>3-Layered & Clean Architectures</li>
<li>Authorization & Authentication using Identity Framework</li>
<li>Custom Middleware</li>

          </ul>
        </li>
    </ul>
  );

  const databasesyllabus = (
    <ul type="square">

  <li>
    <b>MS SQL Server</b>
    <ul type="disc">
      <li>Intro to DBMS & RDBMS</li>
<li>Introduction to SQL Server</li>
<li>Intoduction to SQL</li>
<li>Data Types in SQL</li>
<li>Basic of SQL, Types of SQL Statements</li>
<li>DDL - create, alter, drop, truncate</li>
<li>DML - select, insert, update, delete</li>
<li>TCL - commit, rollback</li>
<li>DCL - grant, revoke</li>
<li>Tables</li>
<li>Constraints - NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT, INDEX</li>
<li>Identity Column</li>
<li>Data Integrity</li>
<li>Clauses - selete, top, distinct, from, where, group by, having, order by</li>
<li>Joins - inner join, outer join, self join & cross join</li>
<li>Sub Queries - Sub queries, corelated subquries</li>
<li>Views</li>
<li>Functions - scalar, inline & multi valued tabular functions</li>
<li>Stored Procedures</li>
<li>Triggers - ddl, dml, log on triggers</li>
<li>Indexes - clustered, non clustered & unique indexes</li>
    </ul>
  </li>
    </ul>

  );

  const sdlc = (
    <ul type="square">

  <li>
    <b>SDLC</b>
    <ul type="disc">
      <li>Introduction to SDLC</li>
      <li>Why do we need SDLC</li>
      <li>SDLC Phases</li>
      <li>Requirements Gathering</li>
      <li>Designing - HLD, LLD</li>
      <li>Coding</li>
      <li>Testing</li>
      <li>Deployment</li>
      <li>Maintenance</li>
    </ul>
  </li>

  <li>
    <b>SDLC Models</b>
    <ul type="disc">
      <li>Intro to SDLC Models</li>
      <li>Waterfall Model</li>
      <li>Iterative Model</li>
      <li>Prototype Model</li>
      <li>Spiral Model</li>
      <li>Fish Model</li>
      <li>V-Model</li>
      <li>Incremental Model</li>
      <li>Big Bang Model</li>
      <li>RAD Model</li>
      <li>Agile Model</li>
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
      title: "Client Side - Front End",
      content: clientSideContent,
    },
    {
      title: "Server Side - .Net Core",
      content: javasyllabus,
    },
    {
      title: "Database - My SQL Server",
      content: databasesyllabus,
    },
    {
      title: "SDLC - Different SDLC Models",
      content: sdlc,
    },
    {
      title: "Code Collaboration - Git, Github",
      content: versioncontrol,
    },
    {
      title: "Project - End to End Live Project",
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
            background-color: #004aad;
            color: white;
            font-weight: 700;
            border-color: #004aad;
          }
        `}
      </style>

    <div className="col-12 col-sm-7"
      style={{
      }}
    >
      {/* Title */}
      <p style={{ fontSize: "11px", fontWeight: "22",  marginBottom: "15px" }}>
        <b>You will be exposed to the following DotNet FullStack training content</b>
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
                    border: "2px solid #004aad",
                    color: "#004aad",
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
