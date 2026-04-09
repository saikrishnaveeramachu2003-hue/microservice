import { useState } from "react";

export default function CourseCurriculumms() {
  const [openIndex, setOpenIndex] = useState(null);

  const excel = (
    <ul type="square">

      <li>Introduction about MS Excel Application</li>
        <li>Basic Parts of MS Excel Window</li>
        <li>File Menu of MS Excel Application</li>
        <li>Excel Work Book & Work Sheet</li>
        <li>Data Clipboard Settings</li>
        <li>Setting Font Formats</li>
        <li>Cell Data Alignments</li>
        <li>Number Format Cells</li>
        <li>Table Format Cells & Styles</li>
        <li>Insert Work Sheet Columns & Rows</li>
        <li>Delete Work Sheet Columns & Rows</li>
        <li>Adjust Columns Widths & Rows Height</li>
        <li>Visibility & Organize Work Sheets</li>
        <li>Data Series Fillings</li>
        <li>Cells Data Paste Special</li>
        <li>Insert Hyperlinks</li>
        <li>Insert Header & Footer</li>
        <li>Set the Paper Margins, Orientation, Size</li>
        <li>Set Print Area & Insert Page Breaks</li>
        <li>Sheet Background & Print Titles</li>
        <li>Set Scale to Fit of Sheet</li>
        <li>Print Gridlines & Headings</li>
        <li>Date, Time, Mathematical, Financial, Statistical, Logical, Text Formulas</li>
        <li>Name Manager with Define Names</li>
        <li>Protect Work Sheet</li>
        <li>Workbook Views</li>
        <li>Set Sheet Zoom Levels</li>
        <li>Set Sheet Freeze Panes</li>
        <li>SUMIF, COUNTIF, Subtotal, Database, VLOOKUP, HLOOKUP, Formulas</li>
        <li>Text To Columns</li>
        <li>Create Cell Conditional Formatting</li>
        <li>Create Pivot Tables & Graphical Reports</li>
        <li>Remove Duplicates</li>
        <li>Auto Filter Functions</li>
        <li>Advanced Filter Data Functions</li>
        <li>Calculating Inputs with Goal Seek</li>
        <li>Calculating Results with Data Table</li>
        <li>Subtotal Functions with Category Wise</li>
    </ul>
  );

 const tableau = (
  <ul type="square">
    <li>
      Tableau
      <ul type="disc">
        <li>Introduction to Tableau</li>
        <li>BI Concepts</li>
        <li>What is Tableau? Why Data Visualization?</li>
        <li>Unique Features compared to Traditional BI Tools</li>
        <li>Tableau Overview & Architecture</li>
        <li>File Types & Extensions</li>

        <li><b>Tableau Products</b></li>
        <li>Desktop</li>
        <li>Server</li>
        <li>Publisher</li>
        <li>Public</li>
        <li>Tableau Reader</li>

        <li><b>Data Connections in Tableau Interface</b></li>
        <li>Connecting to Tableau Data Server</li>
        <li>Types of Join</li>
        <li>When to Use Joining</li>
        <li>What is Data Blending</li>
        <li>When to Use Data Blending</li>
        <li>Joining vs. Blending</li>
        <li>Creating Data Extracts in Tableau</li>
        <li>Establishing a Connection and Creating an Extract</li>
        <li>How Tableau Optimizes Performance</li>
        <li>Shadow Extracts</li>
        <li>Prepare your Data for Analysis</li>

        <li><b>Organizing and Simplifying Data</b></li>
        <li>Filters & Applying Filters</li>
        <li>Quick Filters</li>
        <li>Sorting of Data</li>
        <li>Creating Combined Fields</li>
        <li>Creating Groups and Defining Aliases</li>
        <li>Working with Sets and Combined Sets</li>
        <li>Drill to Other Levels in a Hierarchy</li>
        <li>Grand Totals and Subtotals</li>
        <li>Tableau Bins</li>
        <li>Fixed Sized Bins</li>
        <li>Variable Sized Bins</li>
        <li>Creating and Using Parameters</li>
        <li>Parameter Controls</li>
        <li>Using Parameters for Titles, Logic Statements, Top X</li>
        <li>Cross Tabs (Pivot Tables)</li>
        <li>Page Trails</li>
        <li>Dual Axis / Multiple Measures</li>

        <li><b>Building Chart Types</b></li>
        <li>Combined Axis</li>
        <li>Combination Charts</li>
        <li>Geocoding and Geographic Mapping</li>
        <li>Scatter Plots</li>
        <li>Text Tables and Highlight Tables</li>
        <li>Heat Maps</li>
        <li>Histograms</li>
        <li>Pie Charts</li>
        <li>Bullet Charts</li>

        <li><b>Advanced Chart Types</b></li>
        <li>Pareto Charts</li>
        <li>Waterfall Charts</li>
        <li>Gantt Charts</li>
        <li>Box Plots</li>
        <li>Sparkline Charts</li>
        <li>Density Charts</li>
        <li>KPI Charts</li>
        <li>Small Multiples</li>
        <li>Market Basket Analysis</li>

        <li><b>Calculations</b></li>
        <li>String, Date and Arithmetic Calculations</li>
        <li>Aggregation Options</li>
        <li>Quick Table Calculations</li>
        <li>Logic and Conditional Calculations</li>
        <li>Conditional Filters</li>
        <li>Advanced Table Calculations</li>
        <li>Scope and Direction</li>
        <li>Complex Calculations</li>
        <li>Addressing and Partitioning</li>
        <li>Difference from Average</li>
        <li>Discrete Aggregations</li>
        <li>Ranking within Higher Levels</li>
        <li>Working with Dates and Times</li>
        <li>LOD Calculations</li>

        <li><b>Logic Statements & Formatting</b></li>
        <li>Formatting Visualizations</li>
        <li>Labels and Annotations</li>
        <li>Titles and Captions</li>
        <li>Visual Best Practices</li>

        <li><b>Mapping</b></li>
        <li>Custom Geocoding</li>
        <li>Symbol Map and Filled Map</li>
        <li>Background Images</li>
        <li>Geographic Search</li>
        <li>Pan, Zoom, Lasso and Radial Selection</li>
        <li>WMS Server Maps</li>

        <li><b>Statistics</b></li>
        <li>Reference Lines, Bands and Distribution</li>
        <li>Trend Lines and Trend Models</li>
        <li>Statistical Summary Card</li>
        <li>Drag and Drop Analytics</li>
        <li>Instant Analysis</li>
        <li>Cohort Analysis</li>
        <li>Forecasting</li>

        <li><b>Dashboard</b></li>
        <li>Build Interactive Dashboards</li>
        <li>Dashboard Best Practices</li>
        <li>Creating Dashboard and Importing Sheets</li>
        <li>Dashboard Actions and Interactions</li>
        <li>Running Actions</li>
        <li>Sharing Reports</li>
        <li>Exporting Work</li>
        <li><b>Mock Dashboard Practice</b></li>
      </ul>
    </li>
  </ul>
);

 const python = (
  <ul type="square">
    <li>
      Python
      <ul type="disc">
        <li><b>Python - Basics</b></li>
        <li>Introduction to Python, Syntax, Data Types</li>
        <li>Operators and Expressions</li>
        <li>Control Flow (If-Else, Nested Ifs)</li>
        <li>Loops – For, While, Break, Continue</li>
        <li>Functions and Scope</li>
        <li>Error Handling – Try, Except</li>
        <li>Strings and String Methods</li>
        <li>Lists and List Operations</li>
        <li>Dictionaries and Sets</li>

        <li><b>Python for Data</b></li>
        <li>Introduction to NumPy – Arrays and Operations</li>
        <li>Indexing and Slicing Arrays</li>
        <li>Array Math and Broadcasting</li>
        <li>Pandas – Series and DataFrames</li>
        <li>Import / Export Data (CSV, Excel)</li>
        <li>Filtering and Subsetting</li>
        <li>GroupBy and Aggregation</li>
        <li>Data Cleaning Basics (Handling NaNs)</li>
        <li>Merging and Joining Datasets</li>

        <li><b>Data Visualization</b></li>
        <li>Introduction to Data Visualization</li>
        <li>Importance of Data Visualization</li>
        <li>Types of Data Visualizations</li>
        <li>Choosing the Right Visualization</li>
        <li>Best Practices for Effective Visualizations</li>
        <li>Common Pitfalls in Data Visualization</li>

        <li><b>Matplotlib</b></li>
        <li>Introduction</li>
        <li>Pyplot</li>
        <li>Figure Class</li>
        <li>Axes Class</li>
        <li>Setting Limits and Tick Labels</li>
        <li>Multiple Plots</li>
        <li>Legend</li>
        <li>Different Types of Plots</li>
        <li>Line Graph</li>
        <li>Bar Chart</li>
        <li>Histograms</li>
        <li>Scatter Plot</li>
        <li>Pie Chart</li>
        <li>3D Plots</li>
        <li>Working with Images</li>
        <li>Customizing Plots</li>

        <li><b>Seaborn</b></li>
        <li>catplot() Function</li>
        <li>stripplot() Function</li>
        <li>boxplot() Function</li>
        <li>violinplot() Function</li>
        <li>pointplot() Function</li>
        <li>barplot() Function</li>
        <li>relplot() Function</li>
        <li>scatterplot() Function</li>
        <li>regplot() Function</li>
        <li>lmplot() Function</li>
        <li>FacetGrid() Function</li>
        <li>Multi-plot Grids</li>
        <li>Statistical Plots</li>
        <li>Color Palettes</li>
        <li>Faceting</li>
        <li>Regression Plots</li>
        <li>Distribution Plots</li>
        <li>Categorical Plots</li>
        <li>Pair Plots</li>
      </ul>
    </li>
  </ul>
);


  const sql = (
  <ul type="square">
    <li>
      SQL - Server
      <ul type="disc">
        <li><b>Database Fundamentals</b></li>
        <li>Intro to DBMS & RDBMS</li>
        <li>Introduction to SQL Server</li>
        <li>Introduction to SQL</li>
        <li>Data Types in SQL</li>
        <li>Basics of SQL and Types of SQL Statements</li>

        <li><b>SQL Statements</b></li>
        <li>DDL – Create, Alter, Drop, Truncate</li>
        <li>DML – Select, Insert, Update, Delete</li>
        <li>TCL – Commit, Rollback</li>
        <li>DCL – Grant, Revoke</li>

        <li><b>Tables & Constraints</b></li>
        <li>Tables</li>
        <li>Constraints – NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT, INDEX</li>
        <li>Identity Column</li>
        <li>Data Integrity</li>

        <li><b>Clauses</b></li>
        <li>Select, Top, Distinct, From, Where</li>
        <li>Group By, Having</li>
        <li>Order By</li>

        <li><b>Joins & Queries</b></li>
        <li>Joins – Inner Join, Outer Join, Self Join, Cross Join</li>
        <li>Sub Queries</li>
        <li>Correlated Sub Queries</li>

        <li><b>Database Objects</b></li>
        <li>Views</li>
        <li>Functions – Scalar, Inline & Multi-Valued Table Functions</li>
        <li>Stored Procedures</li>
        <li>Triggers – DDL, DML, Logon Triggers</li>

        <li><b>Indexes</b></li>
        <li>Clustered Indexes</li>
        <li>Non-Clustered Indexes</li>
        <li>Unique Indexes</li>
      </ul>
    </li>
  </ul>
);

  const powerbi = (
    <li>Introduction to Power BI
  <ul type="disc">
    <li>Power BI Job Roles in Real-time</li>
    <li>Power BI Data Analyst Job Roles</li>
    <li>Business Analyst - Job Roles</li>
    <li>Power BI Developer - Job Roles</li>
    <li>Power BI for Data Scientists</li>
    <li>Comparing MSBI and Power BI</li>
    <li>Comparing Tableau and Power BI</li>
    <li>MCSA 70-778, MCSA 70-779 Exam</li>
    <li>Types of Reports in Real-World</li>
    <li>Interactive & Paginated Reports</li>
    <li>Analytical & Mobile Reports</li>
    <li>Data Sources Types in Power BI</li>
    <li>Power BI Licensing Plans - Types</li>
    <li>Power BI Training : Lab Plan</li>
    <li>Power BI Dev & Prod Environments</li>
    <li>Understanding the Power BI Tools</li>
    <li>Installing Power BI & Connecting to Data</li>
    <li>The "Locale" used in the curriculum</li>
    <li>Working with the query Editor</li>
    <li>Working with the data model and creating a visualization</li>
    <li>Basic Report Design</li>
    <li>Power BI Desktop Installation</li>
    <li>Data Sources & Visual Types</li>
    <li>Canvas, Visualizations and Fields</li>
    <li>Get Data and Memory Tables</li>
    <li>In-Memory xvelocity Database</li>
    <li>Table and Tree Map Visuals</li>
    <li>Format Button and Data Labels</li>
    <li>Legend, Category and Grid</li>
    <li>PBIX and PBIT File Formats</li>
    <li>Visual Interaction, Data Points</li>
    <li>Disabling Visual Interactions</li>
    <li>Edit Interactions - Format Options</li>
    <li>SPOTLIGHT & FOCUSMODE</li>
    <li>CSV and PDF Exports. Tooltips</li>
    <li>Power BI EcoSystem, Architecture</li>
    <li>Visual Sync, Grouping</li>
    <li>Slicer Visual : Real-time Usage</li>
    <li>Orientation, Selection Properties</li>
    <li>Single & Multi Select, CTRL Options</li>
    <li>Slicer : Number, Text and Date Data</li>
    <li>Slicer List and Slicer Dropdowns</li>
    <li>Visual Sync Limitations with Slicer</li>
    <li>Disabling Slicers,Clear Selections</li>
    <li>Grouping : Real-time Use, Examples</li>
    <li>List Grouping and Binning Options</li>
    <li>Grouping Static / Fixed Data Values</li>
    <li>Grouping Dynamic / Changing Data</li>
    <li>Bin Size and Bin Limits (Max, Min)</li>
    <li>Bin Count and Grouping Options</li>
    <li>Grouping Binned Data, Classificationx</li>
    <li>Hierarchies, Filters</li>
    <li>Creating Hierarchies in Power BI</li>
    <li>Independent Drill-Down Options</li>
    <li>Dependant Drill-Down Options</li>
    <li>Conditional Drilldowns, Data Points</li>
    <li>Drill Up Buttons and Operations</li>
    <li>Expand & Show Next Level Options</li>
    <li>Dynamic Data Drills Limitations</li>
    <li>Show Data and See Records</li>
    <li>Filters : Types and Usage in Real-time</li>
    <li>Visual Filter, Page Filter, Report Filter</li>
    <li>Basic, Advanced and TOP N Filters</li>
    <li>Category and Summary Level Filters</li>
    <li>DrillThru Filters, Drill Thru Reports</li>
    <li>Keep All Filters Options in DrillThru</li>
    <li>CrossReport Filters, Include, Exclude</li>
    <li>Bookmarks, Azure, Modeling</li>
    <li>Drill-thru Filters, Page Navigations</li>
    <li>Bookmarks: Real-time Usage</li>
    <li>Bookmarks for Visual Filters</li>
    <li>Bookmarks for Page Navigations</li>
    <li>Selection Pane with Bookmarks</li>
    <li>Buttons, Images with Actions</li>
    <li>Buttons, Actions and Text URLs</li>
    <li>Bookmarks View & Selection Pane</li>
    <li>OLTP Databases, Big Data Sourcesx</li>
    <li>Azure Database Access, Reports</li>
    <li>Import & Direct Query with Power BI</li>
    <li>SQL Queries and Enter Data</li>
    <li>Data Modeling : Currency, Relations</li>
    <li>Summary, Format, Synonyms</li>
    <li>Web View & Mobile View in PBI</li>
    <li>Visualization Properties</li>
    <li>Stacked Charts and Clustered Charts</li>
    <li>Line Charts, Area Charts, Bar Charts</li>
    <li>100% Stacked Bar & Column Charts</li>
    <li>Map Visuals: Tree, Filled, Bubble</li>
    <li>Cards, Funnel, Table, Matrix</li>
    <li>Scatter Chart : Play Axis, Labels</li>
    <li>Series Clusters & Selections</li>
    <li>Waterfall Chart and ArcGIS Maps</li>
    <li>Info graphics, Icons and Labels</li>
    <li>Color Saturation, Sentiment Colors</li>
    <li>Column Series, Column Axis in Lines</li>
    <li>Join Types : Round, Bevel, Miter</li>
    <li>Shapes, Markers, Axis, Plot Area</li>
    <li>Display Units, Data Colors, Shapes</li>
    <li>Series, Custom Series and Legends</li>

    <li><strong>Power Query Level 1</strong></li>
    <li>Power Query M Language Purpose</li>
    <li>Power Query Architecture and ETL</li>
    <li>Data Types, Literals and Values</li>
    <li>Power Query Transformation Types</li>
    <li>Table & Column Transformations</li>
    <li>Text & Number Transformations</li>
    <li>Date, Time and Structured Data</li>
    <li>List, Record and Table Structures</li>
    <li>let, source, in statements at the rate M Lang</li>
    <li>Power Query Functions, Parameters</li>
    <li>Invoke Functions, Execution Results</li>
    <li>Get Data, Table Creations and Edit</li>
    <li>Merge and Append Transformations</li>
    <li>Join Kinds, Advanced Editor, Apply</li>
    <li>ETL Operations with Power Query</li>

    <li><strong>Power Query Level 2</strong></li>
    <li>Query Duplicate, Query Reference</li>
    <li>Group By and Advanced Options</li>
    <li>Aggregations with Power Query</li>
    <li>Transpose, Header Row Promotion</li>
    <li>Reverse Rows and Row Count</li>
    <li>Data Type Changes & Detection</li>
    <li>Replace Columns: Text, NonText</li>
    <li>Replace Nulls: Fill Up, Fill Down</li>
    <li>PIVOT, UNPIVOT Transformations</li>
    <li>Move Column and Split Column</li>
    <li>Extract, Format and Numbers</li>
    <li>Date & Time Transformations</li>
    <li>Deriving Year, Quarter, Month, Day</li>
    <li>Add Column : Query Expressions</li>
    <li>Query Step Inserts and Step Edits</li>

    <li><strong>Power Query Level 3</strong></li>
    <li>Creating Parameters in Power Query</li>
    <li>Parameter Data Types, Default Lists</li>
    <li>Static/Dynamic Lists For Parameters</li>
    <li>Removing Columns and Duplicates</li>
    <li>Convert Tables to List Queries</li>
    <li>Linking Parameters to Queries</li>
    <li>Testing Parameters and PBI Canvas</li>
    <li>Multi-Valued Parameter Lists</li>
    <li>Creating Lists in Power Query</li>
    <li>Converting Lists to Table Data</li>
    <li>Advanced Edits and Parameters</li>
    <li>Data Type Conversions, Expressions</li>
    <li>Columns From Examples, Indexes</li>
    <li>Conditional Columns, Expressions</li>

    <li><strong>DAX Functions - Level 1</strong></li>
    <li>DAX : Importance in Real-time</li>
    <li>Real-world usage of Excel, DAX</li>
    <li>DAX Architecture, Entity Sets</li>
    <li>DAX Data Types, Syntax Rules</li>
    <li>DAX Measures and Calculations</li>
    <li>ROW Context and Filter Context</li>
    <li>DAX Operators, Special Characters</li>
    <li>DAX Functions, Types in Real-time</li>
    <li>Vertipaq Engine, DAX Cheat Sheet</li>
    <li>Creating, Using Measures with DAX</li>
    <li>Creating, Using Columns with DAX</li>
    <li>Quick Measures and Summaries</li>
    <li>Validation Errors, Runtime Errors</li>
    <li>Conditional Columns, Expressions</li>
    <li>Dynamic Expressions, IF in DAX</li>

    <li><strong>DAX Functions - Level 2</strong></li>
    <li>Data Modeling Options in DAX</li>
    <li>Detecting Relations for DAX</li>
    <li>Using Calculated Columns in DAX</li>
    <li>Using Aggregated Measures in DAX</li>
    <li>Working with Facts & Measures</li>
    <li>Modeling : Missing Relations</li>
    <li>Modeling : Relation Management</li>
    <li>CALCULATE Function Conditions</li>
    <li>CALCULATE & ALL Member Scope</li>
    <li>RELATED & COUNTROWS in DAX</li>
    <li>Entity Sets and Slicing in DAX</li>
    <li>Dynamic Expressions, RETURN</li>
    <li>Date, Time and Text Functions</li>
    <li>Logical, Mathematical Functions</li>
    <li>Running Total & EARLIER Function</li>

    <li><strong>DAX Functions - Level 3</strong></li>
    <li>Connection with CSV, MS Access</li>
    <li>AVERAGEX and AVERAGE in DAX</li>
    <li>KEEPFILTERS and CALCUALTE</li>
    <li>COUNTROWS, RELATED, DIVIDE</li>
    <li>PARALLELPERIOD, DATEDADD</li>
    <li>CALCULATE & PREVIOUSMONTH</li>
    <li>USERELATIONSHIP, DAX Variables</li>
    <li>TOTALYTD , TOTALQTD</li>
    <li>DIVIDE, CALCULATE, Conditions</li>
    <li>IF..ELSE..THEN Statement</li>
    <li>SELECTEDVALUE, FORMAT</li>
    <li>SUM, DATEDIFF Examples in DAX</li>
    <li>TODAY, DATE, DAY with DAX</li>
    <li>Time Intelligence Functions - DAX</li>

    <li><strong>Power BI Cloud - 1</strong></li>
    <li>Power BI Service Architecture</li>
    <li>Power BI Cloud Components, Use</li>
    <li>App Workspaces, Report Publish</li>
    <li>Reports & Related Datasets Cloud</li>
    <li>Creating New Reports in Cloud</li>
    <li>Report Publish and Report Uploads</li>
    <li>Dashboards Creation and Usage</li>
    <li>Adding Tiles to Dashboards</li>
    <li>Pining Visuals and Report Pages</li>
    <li>Visual Pin Actions in Dashboards</li>
    <li>LIVE Page Interaction in Dashboard</li>
    <li>Adding Media: Images, Custom Links</li>
    <li>Adding Chs and Embed Links</li>
    <li>API Data Sources, Streaming Data</li>
    <li>Streaming Dataset Tiles (REST API)</li>

    <li><strong>Power BI Cloud - 2</strong></li>
    <li>Dashboards Actions, Report Actions</li>
    <li>DataSet Actions: Create Report</li>
    <li>Share, Metrics and Exports</li>
    <li>Mobile View & Dashboard Themes</li>
    <li>Q & A [Cortana] and Pin Visuals</li>
    <li>Export, Subscribe, Subscribe</li>
    <li>Favorite, Insights, Embed Code</li>
    <li>Featured Dashboards and Refresh</li>
    <li>Gateways Configuration, PBI Service</li>
    <li>Gateway Types, Cloud Connections</li>
    <li>Gateway Clusters, Add Data Sources</li>
    <li>Data Refresh : Manual, Automatic</li>
    <li>PBIEngw Service, ODG Logs, Audits</li>
    <li>DataFlows, Power Query Expressions</li>
    <li>Adding Entities and JSON Files</li>

    <li><strong>Excel & RLS</strong></li>
    <li>Import and Upload Options in Excel</li>
    <li>Excel Workbooks and Dashboards</li>
    <li>Datasets in Excel and Dashboards</li>
    <li>Using Excel Analyzer in Power BI</li>
    <li>Using Excel Publisher in PBI Cloud</li>
    <li>Excel Workbooks, PINS in Power BI</li>
    <li>Excel ODC Connections, Power Pivot</li>
    <li>Row Level Security (RLS) with DAX</li>
    <li>Need for RLS in Power BI Cloud</li>
    <li>Data Modeling in Power BI Desktop</li>
    <li>DAX Roles Creation and Testing</li>
    <li>Adding Power BI Users to Roles</li>

    <li><strong>Custom Visualizations & Report Server</strong></li>
    <li>Histogram, Gantt Chart, Infographics</li>
    <li>Report Server, RDL</li>
    <li>Need for Report Server in PROD</li>
    <li>Install, Configure Report Server</li>
    <li>Report Server DB, Temp Database</li>
    <li>Web service URL, Webportal URL</li>
    <li>Creating Hybrid Cloud with Power BI</li>
    <li>Using Power BI DesktopRS</li>
    <li>Uploading Interactive Reports</li>
    <li>Report Builder For Report Server</li>
    <li>Report Builder For Power BI Cloud</li>
    <li>Designing Paginated Reports (RDL)</li>
    <li>Deploy to Power BI Report Server</li>
    <li>Data Source Connections, Report</li>
    <li>Power BI Report Server to Cloud</li>
    <li>Tenant IDs Generation and Use</li>
    <li>Mobile Report Publisher, Usage</li>

    <li><strong>PowerApp</strong></li>
    <li>Overview</li>
    <li>Basic Power App Concept</li>
    <li>Canvas Apps | Navigation | Customization</li>
    <li>Contents (Galleries, Data Cards, Forms, Triggers, Functions & Formulas, Edit Forms, Text Boxes)</li>

    <li><strong>Power BI Service & Power BI Mobile</strong></li>
    <li>Why Power Bi Service?</li>
    <li>Comparison Power BI Free & Premium</li>
    <li>Logging into Power Bi Service</li>
    <li>Interface overview</li>
    <li>Importing data from Desktop to Service</li>
    <li>Dataset menu</li>
    <li>Working on reports</li>
    <li>Dashboard overview</li>
    <li>Workspace & Gateways</li>
    <li>Installing Gateways - Personal & On-premise</li>
    <li>Working alone or collaborating with colleagues</li>
    <li>Collaborating in App Workspace</li>
    <li>Sharing the results</li>
    <li>Publishing the app</li>
    <li>Content packs from online services</li>
    <li>Power Bi Mobile Overview</li>
    <li>Excluding dataset from sharing</li>

    <li><strong>Power BI and Excel Together</strong></li>
    <li>Options for Publishing from Excel</li>
    <li>Pin Excel Elements to Power BI</li>
    <li>Analyze in Excel (Power BI Pro or Premium)</li>
    <li>Excel Publish: Upload and Export to Power BI</li>
    <li>Sharing Published Excel Dashboards (Power BI Pro or Premium)</li>
  </ul>
</li>
  );

  const items = [
    { title: "Microsoft Excel", content: excel },
    { title: "Tableau", content: tableau },
    { title: "Python", content: python },
    { title: "SQL - Server", content: sql },
    { title: "Power BI - Content", content: powerbi },
  ];

 return (
  <div className="row" style={{ backgroundColor: "#f4f7fa", padding: "50px 0" }}>
    <div className="col-12 col-sm-7">
      <p style={{ fontSize: "13px", marginBottom: "15px" }}>
        <b>You will be exposed to the following Data Analytics training content</b>
      </p>

      <div style={{ position: "relative" }}>

        {items.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={index} style={{ marginBottom: "28px" }}>
              <div
                onClick={() => setOpenIndex(isOpen ? null : index)}
                style={{ display: "flex", cursor: "pointer" }}
              >
                <div
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    border: "2px solid #fd901d",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fd901d",
                    fontWeight: "700",
                    backgroundColor: "#fff",
                  }}
                >
                  {isOpen ? "−" : "+"}
                </div>

                <span style={{ marginLeft: "14px" }}>{item.title}</span>
              </div>

              {isOpen && (
                <div style={{ marginLeft: "48px" }}>{item.content}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  </div>
);
}