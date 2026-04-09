import { useState } from "react";

export default function CourseCurriculum() {
  const [openIndex, setOpenIndex] = useState(null);

  const clientSideContent = (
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
          <li>JavaScript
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
          <li>TypeScript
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
          <li>React JS
            <ul type="disc">
              <li>Module 1. Introduction to React.js
                <ul>
                  <li>Setting up a React development environment (e.g., Node.js, npm, Create React App)</li>
                </ul>
              </li>
              <li>Module 2. Creating Your First React Application
                <ul type="disc">
                  <li>Hello World example</li>
                  <li>Understanding React components</li>
                  <li>JSX syntax</li>
                </ul>
              </li>
              <li>Module 3. Understanding Components and Props
                <ul type="disc">
                  <li>Functional components</li>
                  <li>Class components</li>
                  <li>Passing and using props</li>
                </ul>
              </li>
              <li>Module 4. State and Lifecycle
                <ul type="disc">
                  <li>State in React components</li>
                  <li>Updating state</li>
                  <li>Component lifecycle methods</li>
                </ul>
              </li>
              <li>Module 5. React Hooks
                <ul type="disc">
                  <li>useState()</li>
                  <li>useEffect()</li>
                  <li>useContext()</li>
                </ul>
              </li>
              <li>Module 6. Handling Events
                <ul type="disc">
                  <li>Event handling in React</li>
                  <li>Binding event handlers</li>
                  <li>Arrow functions vs. regular functions</li>
                </ul>
              </li>
              <li>Module 7. Working with Forms
                <ul type="disc">
                  <li>Controlled components</li>
                  <li>Handling form submission</li>
                  <li>Form validation</li>
                </ul>
              </li>
              <li>Module 8. Conditional Rendering
                <ul type="disc">
                  <li>Conditional rendering with if statements</li>
                  <li>Ternary operators and logical &amp;&amp; in JSX</li>
                </ul>
              </li>
              <li>Module 9. Lists and Keys
                <ul type="disc">
                  <li>Rendering Lists</li>
                  <li>Using .map() to render lists of elements</li>
                  <li>Providing a key for each item</li>
                </ul>
              </li>
              <li>Module 10. Understanding Keys
                <ul type="disc">
                  <li>The importance of keys in React</li>
                  <li>Choosing the correct key</li>
                </ul>
              </li>
              <li>Module 11. Styling in React.js
                <ul type="disc">
                  <li>CSS in React</li>
                  <li>Different approaches for styling (CSS, CSS-in-JS, CSS Modules)</li>
                  <li>Inline styles</li>
                  <li>Styling Libraries</li>
                  <li>Popular CSS frameworks (e.g., Bootstrap, Material-UI)</li>
                </ul>
              </li>
              <li>Module 12. React Router
                <ul type="disc">
                  <li>Introduction to React Router</li>
                  <li>Setting up React Router</li>
                  <li>Creating routes</li>
                  <li>Navigating with React Router</li>
                  <li>Using Link and NavLink</li>
                  <li>Nested Routes and Dynamic Routing</li>
                  <li>Nested routes</li>
                  <li>Passing parameters to routes</li>
                </ul>
              </li>
              <li>Module 13. State Management with Redux
                <ul type="disc">
                  <li>Introduction to Redux</li>
                  <li>Understanding the need for state management</li>
                  <li>Basic concepts: actions, reducers, store</li>
                  <li>Setting Up Redux</li>
                  <li>Installing Redux and setting up a store</li>
                  <li>Creating actions and reducers</li>
                  <li>Connecting React with Redux</li>
                  <li>Using connect to connect components to the store</li>
                  <li>Dispatching actions</li>
                </ul>
              </li>
              <li>Module 14. Asynchronous Programming and API Integration
                <ul type="disc">
                  <li>AJAX and Fetch API</li>
                  <li>Making HTTP requests in React</li>
                  <li>Fetching data from an API</li>
                  <li>Async/Await and Promises</li>
                </ul>
              </li>
              <li>Module 15. Handling Errors in React Applications
                <ul type="disc">
                  <li>Error handling and debugging</li>
                  <li>Debugging React apps</li>
                  <li>Performance optimization</li>
                  <li>Memoization</li>
                  <li>React.memo and PureComponent</li>
                </ul>
              </li>
              <li>Module 16. Deploying a React Application
                <ul type="disc">
                  <li>Deployment</li>
                  <li>Cloud Services (Netlify, Vercel)</li>
                </ul>
              </li>
            </ul>
          </li>
        
      
    </ul>

  );

  const javasyllabus = (
    <ul type="square">

        <li><b>Introduction to Java</b></li>

        <li>
          <b>Java Tokens</b>
          <ul type="disc">
            <li>Comments</li>
            <li>Identifiers</li>
            <li>Keywords</li>
            <li>Character Set</li>
            <li>Variables</li>
            <li>
              Datatypes
              <ul type="disc">
                <li>Primitive Datatypes</li>
                <li>Reference Datatypes</li>
              </ul>
            </li>
          </ul>
        </li>

        <li>
          <b>Working with Java Editor Softwares and IDE</b>
          <ul type="disc">
            <li>EditPlus</li>
            <li>NetBeans</li>
            <li>Eclipse</li>
          </ul>
        </li>

        <li>
          <b>Type Conversion, Casting &amp; Promotion</b>
          <ul type="disc">
            <li>Widening Type Casting</li>
            <li>Narrowing Type Casting</li>
          </ul>
        </li>

        <li><b>Operators and Control Statements</b></li>

        <li>
          <b>Method and Types of Methods</b>
          <ul type="disc">
            <li>Mutable Methods</li>
            <li>Immutable Methods</li>
            <li>Initialize Methods</li>
          </ul>
        </li>

        <li>
          <b>Constructor and Types of Constructors</b>
          <ul type="disc">
            <li>Compiled Constructor</li>
            <li>Default Constructor</li>
            <li>Parameterized Constructor</li>
            <li>Constructor Overloading</li>
            <li>Constructor Nesting</li>
            <li>Copy Constructor</li>
          </ul>
        </li>

        <li><b>Block and Types of Blocks</b></li>
        <li><b>Declarations, Invocations and Executions</b></li>
        <li><b>Compiler &amp; JVM Architecture</b></li>

        <li>
          <b>Static Members and their Execution Control Flow</b>
          <ul type="disc">
            <li>Static Fields</li>
            <li>Static Methods</li>
            <li>Static Blocks</li>
          </ul>
        </li>

        <li><b>Non-Static Members and their Execution Control Flow</b></li>

        <li>
          <b>Final</b>
          <ul type="disc">
            <li>Final Variables</li>
            <li>Final Methods</li>
            <li>Final Classes</li>
          </ul>
        </li>

        <li>
          <b>Deleting an Object</b>
          <ul type="disc">
            <li>Garbage Collection</li>
            <li>Garbage Collector</li>
          </ul>
        </li>

        <li>
          <b>Arrays</b>
          <ul type="disc">
            <li>Single Dimension</li>
            <li>Double Dimension</li>
            <li>Jagged Arrays</li>
          </ul>
        </li>

        <li><b>Var-arg Types</b></li>
        <li><b>Classes and Types of Classes</b></li>
        <li><b>Abstract Method and Abstract Classes</b></li>
        <li><b>Interface</b></li>
        <li><b>Packages with Static Imports</b></li>
        <li><b>Working with JAR</b></li>

        <li>
          <b>Modifiers</b>
          <ul type="disc">
            <li>
              Non-Access Modifiers
              <ul type="disc">
                <li>Static</li>
                <li>Final</li>
                <li>Transient</li>
                <li>Volatile</li>
                <li>Synchronized</li>
                <li>Abstract</li>
                <li>Strictfp</li>
              </ul>
            </li>
            <li>
              Access Modifiers
              <ul type="disc">
                <li>Private</li>
                <li>Protected</li>
                <li>Public</li>
                <li>Default</li>
              </ul>
            </li>
          </ul>
        </li>

        <li>
          <b>Reading Runtime Values from Keyboard and Properties File</b>
          <ul type="disc">
            <li>Using BufferedReader</li>
            <li>Using Command Line Arguments</li>
            <li>Using Scanner Class</li>
            <li>Using DataInputStream</li>
          </ul>
        </li>

        <li><b>OOPS – Fundamentals</b></li>
        <li><b>Class and Object</b></li>

        <li>
          <b>Inheritance</b>
          <ul type="disc">
            <li>Single</li>
            <li>Multi-Level</li>
            <li>Multiple</li>
            <li>Hierarchical</li>
            <li>Hybrid</li>
            <li>Multi-Path</li>
          </ul>
        </li>

        <li>
          <b>Polymorphism</b>
          <ul type="disc">
            <li>Compile-Time</li>
            <li>Run-Time</li>
          </ul>
        </li>

        <li><b>Coupling and Cohesion</b></li>
        <li><b>Enum and Annotation</b></li>

        <li>
          <b>Advanced Java Training Course Overview</b>

          <ul type="disc">
            <li>
              <b>JDBC 4.0</b>
              <ul type="circle">
                <li>Introduction to JDBC</li>
                <li>JDBC Architecture</li>
                <li>java.sql Package</li>
                <li>Connection, Statement, ResultSet</li>
                <li>Prepared Statement</li>
                <li>Callable Statement</li>
                <li>Scrollable and Updatable ResultSet</li>
                <li>Batch Updates</li>
                <li>ResultSetMetaData</li>
                <li>Simple Transaction Management</li>
                <li>Four Levels of JDBC Drivers</li>
                <li>Features of JDBC 3.0</li>
              </ul>
            </li>
          </ul>
        </li>

    </ul>
  );

  const databasesyllabus = (
    <ul type="square">

  <li>
    <b>Introduction to DBMS</b>
    <ul type="disc">
      <li>Approach to Data Management</li>
      <li>Introduction to prerequisites</li>
      <li>File and File system</li>
      <li>Disadvantages of file</li>
      <li>Review of Database Management Terminology</li>
      <li>Database Models</li>
      <li>Hierarchical Model</li>
      <li>Network Model</li>
      <li>Relational Model</li>
    </ul>
  </li>

  <li>
    <b>Introduction to RDBMS</b>
    <ul type="disc">
      <li>Features of RDBMS</li>
      <li>Advantages of RDBMS over FMS and DBMS</li>
      <li>The 12 rules (E.F Codd’s Rules – RDBMS)</li>
      <li>Support of Normalization Process for Data Management</li>
      <li>Oracle Corporation Products</li>
      <li>Oracle Versions</li>
      <li>About SQL &amp; SQL*PLUS</li>
    </ul>
  </li>

  <li>
    <b>Sub Language Commands</b>
    <ul type="disc">
      <li>Data Definition Language (DDL)</li>
      <li>Data Retrieval Language (DRL)</li>
      <li>Data Manipulation Language (DML)</li>
      <li>Transaction Control Language (TCL)</li>
      <li>Database Security and Privileges (DCL)</li>
    </ul>
  </li>

  <li>
    <b>Introduction to SQL Database Object</b>
    <ul type="disc">
      <li>Oracle Predefined Data types</li>
      <li>DDL Commands</li>
      <li>Create, Alter (add, modify, rename, drop) Columns, Rename, Truncate, Drop</li>
      <li>DML - Insert, Update, Delete</li>
      <li>DQL - SELECT Statements using WHERE clause</li>
      <li>Comparison and Conditional Operators</li>
      <li>Arithmetic and Logical Operators</li>
      <li>Set Operators (UNION, UNION ALL, INTERSECT, MINUS)</li>
      <li>
        Special Operators – IN (NOT IN), BETWEEN (NOT BETWEEN), 
        LIKE (NOT LIKE), IS NULL (IS NOT NULL)
      </li>
      <li>Working with DML, DRL Commands</li>
      <li>Operators Support</li>
    </ul>
  </li>

  <li>
    <b>Built-in Functions</b>
    <ul type="disc">
      <li>Arithmetic Functions</li>
      <li>Character Functions</li>
      <li>Date Functions</li>
      <li>Conversion Functions</li>
      <li>Aggregate Functions</li>
      <li>OLAP Functions</li>
      <li>General Functions</li>
    </ul>
  </li>

  <li>
    <b>Grouping the Result of a Query</b>
    <ul type="disc">
      <li>Using GROUP BY and HAVING Clause of DRL Statement</li>
      <li>Using ORDER BY Clause</li>
    </ul>
  </li>

  <li>
    <b>Working with Integrity Constraints</b>
    <ul type="disc">
      <li>Importance of Data Integrity</li>
      <li>Support of Integrity Constraints for Relating Table in RDBMS</li>
      <li>NOT NULL Constraint</li>
      <li>UNIQUE Constraint</li>
      <li>PRIMARY KEY Constraint</li>
      <li>FOREIGN KEY Constraint</li>
      <li>CHECK Constraint</li>
      <li>Working with Different Types of Integrity Constraints</li>
      <li>REF Constraint</li>
      <li>Understanding ON DELETE Clause in Referential Integrity Constraint</li>
      <li>Working with Composite Constraint</li>
      <li>Applying DEFAULT Option to Columns</li>
      <li>Working with Multiple Constraints upon a Column</li>
      <li>Adding Constraints to a Table</li>
      <li>Dropping of Constraints</li>
      <li>Enabling / Disabling Constraints</li>
      <li>Querying for Constraints Information</li>
    </ul>
  </li>

  <li>
    <b>Querying Multiple Tables (Joins)</b>
    <ul type="disc">
      <li>Equi Join / Inner Join / Simple Join</li>
      <li>Cartesian Join</li>
      <li>Non-Equi Join</li>
      <li>Outer Joins</li>
      <li>Self Join</li>
    </ul>
  </li>

  <li>
    <b>Working with Sub Queries</b>
    <ul type="disc">
      <li>Understanding the Practical Approach to Sub Queries</li>
      <li>What is the Purpose of a Sub Query?</li>
      <li>Sub Query Principle and Usage</li>
      <li>Type of Sub Queries</li>
      <li>Single Row</li>
      <li>Multiple Row</li>
      <li>Applying Group Functions in Sub Queries</li>
      <li>The impact of Having Clause in Sub Queries</li>
      <li>IN, ANY/SOME, ALL Operators in Sub Queries</li>
      <li>Correlated Sub Queries</li>
      <li>EXISTS and NOT EXISTS Operators</li>
    </ul>
  </li>

  <li>
    <b>Working with DCL, TCL Commands</b>
    <ul type="disc">
      <li>Grant, Revoke</li>
      <li>Commit, Rollback, Savepoint</li>
      <li>SQL Editor Commands</li>
      <li>SQL Environment Settings</li>
    </ul>
  </li>

  <li>
    <b>Locks</b>
    <ul type="disc">
      <li>Row Level Locks</li>
      <li>Table Level Locks</li>
      <li>Shared Lock</li>
      <li>Exclusive Lock</li>
      <li>Dead Lock</li>
    </ul>
  </li>

  <li>
    <b>Exceptions in PL/SQL</b>
    <ul type="disc">
      <li>Types of Exceptions</li>
      <li>User Defined Exceptions</li>
      <li>Pre Defined Exceptions</li>
      <li>Raise Application Error</li>
      <li>SQL Error Code Values</li>
    </ul>
  </li>

  <li>
    <b>Database Triggers in PL/SQL</b>
    <ul type="disc">
      <li>Types of Triggers</li>
      <li>Row Level Triggers</li>
      <li>Statement Level Triggers</li>
      <li>DDL Triggers</li>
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
      title: "Server Side - Java",
      content: javasyllabus,
    },
    {
      title: "Database - Oracle",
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
      <p style={{ fontSize: "12px", fontWeight: "20",  marginBottom: "12px" }}>
        You will be exposed to the following Java Full Stack training content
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
