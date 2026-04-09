import { useState } from "react";

export default function CourseCurriculum2() {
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
    <li>What is Python?</li>
    <li>Uses of Python</li>
    <li>Features of Python</li>
    <li>
      Working with different types of Python like
      <ul>
        <li>CPython</li>
        <li>Jython</li>
        <li>IronPython</li>
        <li>PyPy</li>
        <li>Python XY</li>
        <li>Anaconda Python</li>
      </ul>
    </li>
<li>
    <b>Python Environment</b>
    <ul type="disc">
      <li>Installation of Python</li>
<li>Path Settings of Python</li>
<li>Python Shell, Editors, IDLEs</li>
<li>Working with PyCharm</li>
<li>Working with Jupyter Notebook</li>
<li>Working with Spyder</li>
<li>Working with Google Colab</li>
<li>Basic Syntax</li>
<li>Running Python Scripting</li>
<li>Language fundamentals</li>
<li>Keywords, Data types</li>
<li>Static Data types Vs Dynamic Data types</li>
<li>Collection Types</li>
<li>Mutable Objects vs Immutable Objects</li>
<li>Naming Conventions</li>
<li>Print( ) , type( ), id( ) functions</li>
<li>Input( )</li>
<li>Type conversion Function</li>
<li>Del Keyword</li>
    </ul>
  </li>

  <li>
    <b>Operators</b>
    <ul type="disc">
      <li>Arithmetic Operators</li>
<li>Relational Operations</li>
<li>Logical Operations</li>
<li>Assignment Operators</li>
<li>Short hand Assignment Operator</li>
<li>Membership Operators</li>
<li>Bitwise Operators</li>
<li>Identity Operators</li>
<li>Conditional Operator</li>
<li>Evaluating expressions</li>
<li>Walrus Operator</li>
    </ul>
  </li>

  <li>
    <b>Conditional Statements</b>
    <ul type="disc">
      <li>Simple if</li>
<li>If..else</li>
<li>If..elif</li>
<li>Nested If</li>
<li>Match case</li>
    </ul>
  </li>

  <li>
    <b>Control Statement or Looping Statements</b>
    <ul type="disc">
      <li>While Loop</li>
<li>While..else</li>
<li>For loop</li>
<li>For..else</li>
<li>Nested Loops</li>
<li>Break Statement</li>
<li>Continue Statement</li>
<li>Pass Statement</li>
<li>Nested Loops</li>
    </ul>
  </li>

  <li>
    <b>Collections</b>
    <ul type="disc">
      <li>List</li>
<li>Tuple</li>
<li>Set</li>
<li>Frozenset</li>
<li>Dictionary</li>
<li>Collection indexing and slicing</li>
<li>Functions for all Collections</li>
<li>Working with methods of Collections</li>
<li>Nested Collections</li>
<li>Implementation of SET operations</li>
<li>Getting dictionary values</li>
<li>Reading file data into a dictionary</li>
<li>Counting with dictionary using collections module</li>
<li>Difference between other collections vs and dictionary
  <ul>
    <li>Set VS List</li>
<li>List VS Tuple</li>
<li>Set VS Frozenset</li>
  </ul>
</li>
    </ul>
  </li>

  <li>
    <b>String Handling</b>
    <ul type="disc">
      <li>What is String ?</li>
<li>Single line string literal</li>
<li>Multline string literals</li>
<li>F-strings</li>
<li>Raw-strings</li>
<li>Reading string Data by using slicing and indexing</li>
<li>Unpacking and unpacking using slicing</li>
<li>Working With String manipulation methods</li>

    </ul>
  </li>

  <li>
    <b>Functions</b>
    <ul type="disc">
      <li>Defining a function</li>
<li>Calling function</li>
<li>Types of arguments</li>
<li>Default arguments</li>
<li>Non default arguments</li>
<li>Keyword arguments</li>
<li>Non keyword arguments</li>
<li>Arbitrary arguments</li>
<li>Return statement in function</li>
<li>Handling returning values</li>
<li>Global vs local variables</li>
<li>Scope of global variables and local variables</li>
<li>Call by values</li>
<li>Call by reference</li>
<li>Passing function to function</li>
<li>Global keyword and its use</li>
<li>Nonlocal keyword and its use</li>
    </ul>
  </li>

  <li>
  <b>Lambda Functions / Anonymous Functions</b>
  <ul type="disc">
    <li>Working map( )</li>
    <li>Working Filter()</li>
    <li>Filter with None</li>
    <li>Reduce from functools module</li>
  </ul>
</li>

<li>
  <b>Sorting the Collections</b>
  <ul type="disc">
    <li>List collection sorting</li>
    <li>Other collection sorting with sorted( ) function</li>
    <li>Sorting Nested Collections using lambda Expression</li>
  </ul>
</li>

<li>
  <b>Comprehension</b>
  <ul type="disc">
    <li>What is comprehension</li>
    <li>Use of comprehension</li>
    <li>Types of comprehension</li>
    <li>List comprehension</li>
    <li>Tuple comprehension</li>
    <li>Set comprehension</li>
    <li>Dict comprehension</li>
    <li>Nested comprehension</li>
    <li>Comprehension using conditions</li>
  </ul>
</li>

<li>
  <b>Modules</b>
  <ul type="disc">
    <li>What is a module?</li>
    <li>Types of Modules</li>
    <li>The import statement</li>
    <li>Module aliases / renaming a module</li>
    <li>from ... import statement</li>
    <li>Reloading a module using reload()</li>
    <li>dir() function</li>
    <li>Creating user-defined modules</li>
    <li>Working with __name__</li>
    <li>help() function</li>
    <li>Working with pre-defined standard modules (math, datetime, os, sys, string, ...)</li>
  </ul>
</li>

<li>
  <b>Working With Command Line Arguments</b>
  <ul type="disc">
    <li>argv[ ] from sys module</li>
    <li>Counting and reading command line arguments</li>
    <li>Performing operations on the data extracted from command line</li>
  </ul>
</li>

<li>
  <b>Working with Random Module</b>
  <ul type="disc">
    <li>random()</li>
    <li>randint()</li>
    <li>uniform()</li>
    <li>shuffle()</li>
    <li>choice()</li>
  </ul>
</li>

<li>
  <b>Packages</b>
  <ul type="disc">
    <li>Introduction of packages</li>
    <li>__init__.py file</li>
    <li>Defining packages</li>
    <li>Importing from packages</li>
    <li>Defining nested packages</li>
    <li>Local packages and global packages</li>
    <li>Site packages and its importance</li>
  </ul>
</li>

<li>
  <b>Advanced Python</b>
  <ul type="disc">
    <li>OOPS Concepts</li>
<li>Why OOPS?</li>
<li>Difference Between POP and OOPS</li>
<li>Encapsulation</li>
<li>Defining Classes</li>
<li>Creating Objects</li>
<li>self</li>
<li>Instance Variables</li>
<li>Instance Methods</li>
<li>Static Variables</li>
<li>Static Methods</li>
<li>Class Methods</li>
<li>Constructors</li>
<li>Defining Methods</li>
<li>Difference between Function and Method</li>
<li>Object Reference Count</li>
  </ul>
</li>

<li>
  <b>Garbage Collection</b>
  <ul type="disc">
    <li>Deleting an object</li>
<li>Why to delete an object</li>
<li>How to delete an object</li>
<li>What is GC (Garbage Collection)</li>
<li>What is Destructor __del__</li>
<li>Use of Destructor</li>
  </ul>
</li>

<li>
  <b>Inheritance</b>
  <ul type="disc">
    <li>Types of inheritance</li>
<li>super() statement</li>
<li>Built-in properties of object class</li>
<li>Inner Classes</li>
  </ul>
</li>

<li>
  <b>Data Abstraction / Data Hiding</b>
  <ul type="disc">
  <li>Using Access Modifiers</li>
<li>Private, Protected and Public</li>
  </ul>
</li>

<li>
  <b>Polymorphism</b>
  <ul type="disc">
   <li>Method overloading</li>
<li>Method overriding</li>
<li>Constructor overloading</li>
<li>Constructor overriding</li>
<li>MRO</li>
<li>Operator Overloading</li>
<li>Dock Typing</li>
  </ul>
</li>


<li>
  <b>Exception Handling</b>
  <ul type="disc">
    <li>Syntax Errors</li>
<li>Runtime Errors</li>
<li>What is an Exception?</li>
<li>Need of Exception Handling</li>
<li>Predefined Exceptions</li>
<li>try, except, and finally block</li>
<li>Handling Multiple Exceptions</li>
<li>Nested try, except and finally blocks</li>
<li>User Defined Exceptions</li>
<li>raise Statements</li>

  </ul>
</li>

<li>
  <b>File Handling</b>
  <ul type="disc">
   <li>What is a file?</li>
<li>Opening a file</li>
<li>Reading data from a file</li>
<li>Writing data into a file</li>
<li>Closing a file</li>
<li>Working with file methods</li>
<li>Working with CSV files</li>
<li>Working with Excel files</li>
<li>Working with image and audio files</li>
<li>Working with zip and unzipping the files</li>
<li>Working with pickle module</li>
<li>Pickling and unpickling</li>
  </ul>
</li>

<li>
  <b>Regular Expressions</b>
  <ul type="disc">
    <li>What is Regular Expressions</li>
<li>Working with predefined patterns</li>
<li>Working with user defined patterns</li>
<li>Quantifiers</li>
<li>Working with match objects</li>
<li>match(), search(), sub(), subn()</li>
<li>Splitting a string</li>
<li>Replacing text based on the patterns</li>
<li>Project Extracting contact numbers from the Files</li>
  </ul>
</li>

<li>
  <b>Multi Threading</b>
  <ul type="disc">
<li>Introduction</li>
<li>About Multi Tasking</li>
<li>Difference between Thread-based Multi-Tasking and Process-based Multi-Tasking</li>
<li>Defining Thread</li>
<li>Starting Thread</li>
<li>Joining of Threads</li>
<li>Thread safety using synchronization</li>
<li>What is Deadlock and other important features of threading module</li>
  </ul>
</li>

<li>
  <b>Database and Python Database Connectivity (PDBC)</b>
  <ul type="disc">
   <li>What is Database</li>
<li>Difference Between Files and Databases</li>
<li>Difference Between DBMS and RDBMS</li>
<li>Creating Users and Granting Privileges</li>
<li>SQL Commands</li>
<li>Working with Stored Procedures</li>
<li>Transaction Management</li>
<li>Python Iterators vs Generators</li>
<li>PIP</li>
<li>GUI Programming</li>
<li>Pandas</li>
<li>Numpy</li>
<li>Matplotlib</li>

  </ul>
</li>

<li>
  <b>Django</b>
  <ul type="disc">
    <li>Introduction to Django</li>
<li>What is Django</li>
<li>Features of Django</li>
<li>How to create a project</li>
<li>How to create application</li>
<li>Working with complete file structure in Django after creating Django project & application</li>
<li>How to create more than one application</li>
<li>How to create a urls.py file at application to improve performance</li>
<li>Working with MVT design pattern</li>
<li>Working with templates folder for frontend development</li>
<li>Working with Static folder for frontend design development</li>
<li>Implementing JavaScript in Django</li>
<li>Implementing bootstrap in Django</li>
<li>Working with model class in Django</li>
<li>Working with Django forms</li>
  </ul>
</li>


  <li>
    <b>Working with Django model relationship</b>
    <ul type="disc">
   <li>One To One Relationship</li>
<li>Many To One Relationship</li>
<li>Many To Many Relationship</li>
    </ul>
  </li>

   <li>
    <b>Django Exceptions</b>
    <ul type="disc">
   <li>Working with predefine exception</li>
<li>Working with custom exceptionp</li>
<li>Django ORM</li>
<li>Django Cookies & Sessions implementations</li>
<li>Django Custom Routing</li>
<li>Django Image uploading</li>
<li>Django file uploading</li>

    </ul>
  </li>

   <li>
    <b>Introduction to REST APIs and Django REST Framework</b>
    <ul type="disc">
 <li>What are REST APIs?</li>
<li>Introduction to Django REST Framework (DRF)</li>
    </ul>
  </li>

   <li>
    <b>Core Components of DRF</b>
    <ul type="disc">
      <li>Serializers</li>
<li>Views and Viewsets</li>
<li>Routers</li>
    </ul>
  </li>

   <li>
    <b>Securing your API</b>
    <ul type="disc">
     <li>Authentication</li>
<li>Authorization</li>
<li>Throttling</li>
    </ul>
  </li>

   <li>
    <b>Advanced DRF Concepts</b>
    <ul type="disc">
    <li>Filtering, Searching, and Ordering</li>
<li>Pagination</li>
<li>Handling Relationships and Hyperlinking</li>
<li>API Versioning</li>
<li>Caching</li>
<li>Automated API Testing</li>
    </ul>
  </li>

   <li>
    <b>Development Workflow and Tools</b>
    <ul type="disc">
    <li>Project Setup</li>
<li>Database Integration</li>
<li>Testing and Debugging</li>
<li>API Documentation</li>
<li>Deployment Considerations</li>

    </ul>
  </li>

   <li>
    <b>Best Practices and Optimization</b>
    <ul type="disc">
     <li>Designing RESTful URLs</li>
<li>Handling trailing slashes</li>
<li>Utilizing caching for improved performance</li>
<li>Asynchronous views for faster I/O</li>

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
      title: "Server Side - Python",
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
        <b>You will be exposed to the following Python FullStack training content</b>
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
