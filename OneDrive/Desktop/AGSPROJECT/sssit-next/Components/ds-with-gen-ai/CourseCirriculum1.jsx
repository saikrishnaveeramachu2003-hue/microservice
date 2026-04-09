import { useState } from "react";

export default function CourseCurriculum1() {
  const [openIndex, setOpenIndex] = useState(null);

  const PythonContent = (
    <ul type="square">        
          <li>Introduction to Data Science
            <ul type="disc">
              <li>Introduction to Data Science</li>
              <li>Discussion on Course Curriculum</li>
              <li>Introduction to Programming</li>
            </ul>
          </li>
          <li>Python - Basics
            <ul type="disc">
              <li>Introduction to Python, syntax, data types</li>
            <li>Operators and expressions</li>
            <li>Control flow (if-else, nested ifs)</li>
            <li>Loops – for, while, break, continue</li>
            <li>Functions and scope</li>
            <li>Error handling – try, except</li>
            <li>Strings and string methods</li>
            <li> Lists and list operations</li>
            <li>Dictionaries and sets</li>
            </ul>
          </li>
          <li>Python for Data
            <ul type="disc">
              <li>Introduction to Numpy – arrays and operations</li>
              <li>Indexing and slicing arrays</li>
              <li>Array math and broadcasting</li>
              <li>Pandas – Series and DataFrames</li>
              <li>Import/export data (CSV, Excel)</li>
              <li>Filtering and subsetting</li>
              <li>GroupBy and aggregation</li>
              <li>Data cleaning basics (handling NaNs)</li>
              <li>Merging and joining datasets</li>
            </ul>
          </li>
          <li>Matplotlib
            <ul type="disc">
              <li>ntroduction</li>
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
            </ul>
          </li>
          <li>Seaborn
            <ul type="disc">
              <li>catplot() function</li>
              <li>stripplot() function</li>
              <li>boxplot() function</li>
              <li>violinplot() function</li>
              <li>pointplot() function</li>
              <li>barplot() function</li>
              <li>Visualizing statistical relationship with Seaborn relplot() function</li>
              <li>scatterplot() function</li>
              <li>regplot() function</li>
              <li>lmplot() function</li>
              <li>Seaborn Facetgrid() function</li>
              <li>Multi-plot grids</li>
              <li>Statistical Plots</li>
              <li>Color Palettes</li>
              <li>Faceting</li>
              <li>Regression Plots</li>
              <li>Distribution Plots</li>
              <li>Categorical Plots</li>
              <li>Pair Plots</li>
            </ul>
          </li>
          <li>Scipy
            <ul type="disc">
              <li>The Role of Semantic HTML in Modern Development</li>
              <li>New Structural Elements in HTML5 (&lt;header&gt;, &lt;footer&gt;, &lt;main&gt;, &lt;aside&gt;)</li>
              <li>Using &lt;section&gt; and &lt;article&gt; for Content Segmentation</li>
              <li>Benefits for SEO and Accessibility</li>
            </ul>
          </li>
          <li>Forms and input handling
            <ul type="disc">
              <li>Signal and Image Processing (scipy.signal, scipy.ndimage):</li>
              <li>Linear Algebra (scipy.linalg):</li>
              <li>Integration (scipy.integrate)</li>
              <li>Statistics (scipy.stats):</li>
              <li>Spatial Distance and Clustering (scipy.spatial):</li>
            </ul>
          </li>
          <li>Statsmodels
            <ul type="disc">
              <li>Linear Regression (statsmodels.regression):</li>
              <li>Time Series Analysis (statsmodels.tsa):</li>
              <li>Statistical Tests (statsmodels.stats)</li>
              <li>Anova (statsmodels.stats.anova):</li>
              <li>Datasets (statsmodels.datasets):</li>
              
            </ul>
            </li>
            </ul>
          
         
          
          
          
  );

  const Mathematics_ml = (
    <ul type="square">
            <li>Scalars, vectors, matrices – definitions</li>
            <li>Matrix operations and types</li>
            <li>Dot product and cross product</li>
            <li>Matrix multiplication and transposition</li>
            <li>Determinants and inverse</li>
            <li>Eigenvalues and eigenvectors</li>
            <li>Functions and limits</li>
            <li>: Derivatives and partial derivatives</li>
            <li>Gradient and optimization overview</li>
          
    </ul>
  );

  const Statisticssyllabus = (
    <ul type="square">
      <li>Measures of central tendency and spread</li>
      <li>Probability theory and axioms</li>
      <li>Conditional probability, independence</li>
      <li>Baye's theorem</li>
      <li>Probability distributions (Normal, Binomial)</li>
      <li>Central Limit Theorem</li>
      <li>: Z-test and t-test</li>
      <li>Hypothesis testing and confidence intervals</li>
      <li>: Skewness, kurtosis, outliers</li>
      

    </ul>
  );

  const SQL = (
    <ul type="square">

  <li>
    <b>Introducti</b>
    <ul type="disc">
      <li>DBMS Vs RDBMS</li>
      <li>Intro to SQL</li>
      <li>SQL Vs NoSQL</li>
      <li>MySQL Installation</li>
    </ul>
  </li>

  <li>
    <b>Keys</b>
    <ul type="disc">
      <li>Primary Key</li>
      <li>Foreign key</li>
    </ul>
  </li>
   <li>
    <b>Constraints</b>
    <ul type="disc">
      <li>Unique</li>
      <li>Not Null</li>
      <li>Check</li>
      <li>Default</li>
      <li>Auto Increment</li>

    </ul>
  </li>
   <li>
    <b>CRUD Operaction</b>
    <ul type="disc">
      <li>Create</li>
      <li>Retrieve</li>
      <li>Update</li>
      <li>Delete</li>
      <li>Auto Increment</li>
    </ul>
  </li>
   <li>
    <b>SQL Languages</b>
    <ul type="disc">
      <li>Data Definition Language(DDl)</li>
      <li>Data Query Language</li>
      <li>Data Manipulation Language (DML)</li>
      <li>Data Control Language </li>
      <li>Transaction Control Language </li>

    </ul>
  </li>
  <li>
    <b>SQL Commands</b>
    <ul type="disc">
      <li>Create</li>
      <li>Insert</li>
      <li>Alter.Modify,Rename</li>
      <li>Update </li>
      <li>Delete,Truncate ,Drop </li>
      <li>Grant,Revoke</li>
      <li>Commit,Rollback</li>
      <li>Select</li>
    </ul>
  </li>

   <li>
    <b>SQL Clauses</b>
    <ul type="disc">
      <li>Where</li>
      <li>Distinct</li>
      <li>OrderBy</li>
      <li>GroupBy</li>
      <li>Having</li>
      <li>Limit</li>
    </ul>
  </li>
  <li>
    <b>Operactors</b>
    <ul type="disc">
      <li>Comparison Operators</li>
      <li>Logical Operators</li>
      <li>Memdership Operators</li>
      <li>Identity Operators</li>
    </ul>
  </li>
  <li>Wild Cards</li>
  <li>Aggregate Function</li>

  <li>
    <b>SQL Joins</b>
    <ul type="disc">
      <li>Inner Join & outer Join</li>
      <li>Left Join & Right Join</li>
      <li>Self & Cross Join</li>
      <li>Natural Join</li>
    </ul>
  </li>
    </ul>
  );

  const ML = (
  <ul type="square"> 
        <li>What is ML? Types of ML</li>
        <li>ML pipeline: preprocessing to evaluation</li>
        <li>Supervised vs Unsupervised</li>
        <li>Real-world applications and datasets</li>
        <li>Tools and environment setup (sklearn, Colab)</li>

    <li>
      <b>Linear Regression</b>
      <ul type="disc">
        <li>Regression intuition and use-cases</li>
        <li>Least squares method and cost function</li>
        <li>Gradient descent math</li>
        <li>R², MAE, MSE, RMSE</li>
        <li>Implementing Linear Regression in sklearn</li>
        <li>Visualizing regression results</li>
        <li>Polynomial regression</li>
        <li>Handling multicollinearity</li>
        <li>Feature selection basics</li>
      </ul>
    </li>

    <li>
      <b>Logistic Regression</b>
      <ul type="disc">
        <li>Classification vs Regression</li>
        <li>Sigmoid function and decision boundary</li>
        <li>Cost function and gradient descent for classification</li>
        <li>Accuracy, precision, recall, F1 score</li>
        <li>Sklearn implementation + ROC curve</li>
      </ul>
    </li>

    <li>
      <b>Trees and Ensembles</b>
      <ul type="disc">
        <li>Decision trees – concept and splitting</li>
        <li>Gini index vs entropy</li>
        <li>Overfitting and pruning</li>
        <li>Random forests – bagging and voting</li>
        <li>Feature importance and interpretation</li>
        <li>Introduction to Gradient Boosting</li>
        <li>Hyperparameter tuning of trees</li>
        <li>Hands-on with real dataset (Titanic / Loan)</li>
      </ul>
    </li>

    <li>
      <b>Support Vector Machines</b>
      <ul type="disc">
        <li>SVM concept and margin explanation</li>
        <li>Kernel trick – RBF, polynomial</li>
        <li>Hyperparameter tuning (C, gamma)</li>
        <li>Implementing SVM in sklearn</li>
        <li>Visualizing support vectors</li>
      </ul>
    </li>

    <li>
      <b>Clustering</b>
      <ul type="disc">
        <li>K-means clustering</li>
        <li>Elbow method and silhouette score</li>
        <li>Hierarchical clustering</li>
        <li>DBSCAN overview</li>
        <li>Applications and visualization</li>
      </ul>
    </li>

    <li>
      <b>Dimensionality Reduction</b>
      <ul type="disc">
        <li>Introduction</li>
        <li>Curse of dimensionality</li>
        <li>PCA theory and math</li>
        <li>Variance explained and eigenfaces</li>
        <li>PCA in sklearn</li>
        <li>t-SNE for visualization</li>
      </ul>
    </li>

    <li>
      <b>Model Selection and Tuning</b>
      <ul type="disc">
        <li>Train-test split vs cross-validation</li>
        <li>k-fold cross-validation</li>
        <li>GridSearchCV and RandomizedSearchCV</li>
        <li>Feature scaling techniques</li>
        <li>Evaluation strategy and best practices</li>
      </ul>
    </li>

    <li>
      <b>Capstone Project</b>
      <ul type="disc">
        <li>Project planning and dataset selection</li>
        <li>Data cleaning and exploration</li>
        <li>Model development and validation</li>
        <li>Evaluation and tuning</li>
        <li>Final report and presentation prep</li>
      </ul>
    </li>

  </ul>
);
const DLE = (
    <ul type="square">
       <li>
      <b>Deep learning</b>
      <ul type="disc">
        <li>Neural networks basics</li>
        <li>Perceptrons and activation functions</li>
        <li>Loss functions and gradient descent</li>
        <li>Training, validation, test split</li>
        <li>Introduction to PyTorch/TensorFlow (choose one)</li>
        <li>Building a simple feedforward network</li>
        <li>Overfitting, underfitting, regularization</li>
        <li>Optimizers (SGD, Adam)</li>
        <li>ReLU, Sigmoid, Softmax comparison</li>
         <li>Project: Train a digit recognizer on MNIST</li>
      </ul>
    </li>

    </ul>
  );
const PowerBI = (
  <ul type="square">

    <li>
      <b>Introduction</b>
      <ul type="disc">
        <li>Power BI for Data Scientist</li>
        <li>Types of reports</li>
        <li>Data source types</li>
        <li>Installation</li>
      </ul>
    </li>

    <li>
      <b>Basic Report Design</b>
      <ul type="disc">
        <li>Data sources and Visual types</li>
        <li>Canvas and fields</li>
        <li>Table and Tree map</li>
        <li>Format button and Data Labels</li>
        <li>Legend, Category and Grid</li>
        <li>CSV and PDF Exports</li>
      </ul>
    </li>

    <li>
      <b>Visual Sync, Grouping</b>
      <ul type="disc">
        <li>Slicer visual</li>
        <li>Orientation and selection process</li>
        <li>Slicer: Number, Text, Slicer list</li>
        <li>Bin count and Binning</li>
      </ul>
    </li>

    <li>
      <b>Hierarchies and Filters</b>
      <ul type="disc">
        <li>Creating Hierarchies</li>
        <li>Drill Down options</li>
        <li>Expand and Show</li>
        <li>Visual filter, Page filter, Report filter</li>
        <li>Drill Through Reports</li>
      </ul>
    </li>

    <li>
      <b>Power Query</b>
      <ul type="disc">
        <li>Power Query transformations</li>
        <li>Table and Column transformations</li>
        <li>Text and Time transformations</li>
        <li>Power Query functions</li>
        <li>Merge and Append transformations</li>
      </ul>
    </li>

    <li>
      <b>DAX Functions</b>
      <ul type="disc">
        <li>DAX data types and syntax rules</li>
        <li>DAX measures and calculations</li>
        <li>Creating measures</li>
        <li>Creating calculated columns</li>
      </ul>
    </li>

  </ul>
);
const NLP = (
    <ul type="square">
       <li>
      <b>Natural Language Processing (NLP)</b>
      <ul type="disc">
        <li>Text preprocessing (tokenization, stemming, stop words)</li>
        <li>Bag of Words and TF-IDF</li>
        <li>Word embeddings: Word2Vec, GloVe</li>
        <li>Sentiment analysis with scikit-learn</li>
        <li>POS tagging, NER using spaCy</li>
        <li>Introduction to Hugging Face library</li>
        <li>Using pre-trained transformers</li>
        <li>Text classification with BERT</li>
        <li>Hands-on: Fine-tune BERT</li>
      </ul>
    </li>

    </ul>
  );
  const TLLMS = (
    <ul type="square">
      <li>What are transformers?</li>
      <li>Encoder-decoder architecture</li>
      <li>Attention mechanism in detail</li>
      <li>Self-attention and positional encoding</li>
      <li>Overview of GPT, BERT, T5, LLaMA</li>
      <li>Inference from pre-trained LLMs</li>
      <li>Text generation using GPT-2</li>
      <li>Hugging Face pipeline for text tasks</li>
      <li>Zero-shot and few-shot learning</li>
    </ul>
  );
  const PE = (
    <ul type="square">
      <li>What is prompt engineering?</li>
      <li>Prompt structure – few-shot, zero-shot, chain-of-thought</li>
      <li>Designing good prompts with GPT-3.5/GPT-4</li>
      <li>Prompt templates and formatting</li>
      <li>Hands-on with OpenAI API</li>
      <li>Using temperature, top_p, max_tokens effectively</li>
      <li>Prompt tuning vs fine-tuning</li>
      <li>Testing prompts using LangChain PromptTemplate</li>
      <li>Case study: customer support prompt design</li>
      <li>Mid-term project: Multi-turn prompt-based chatbot</li>
    </ul>
  );

const TL = (
    <ul type="square">
      <li>Introduction to LangChain framework</li>
      <li>LLMChain, PromptTemplate, chains</li>
      <li>Agents and tools in LangChain</li>
      <li>Vector stores and embeddings with FAISS</li>
      <li>Introduction to OpenAI Python SDK</li>
      <li>Role of environment variables and API keys</li>
      <li>Hugging Face Transformers deeper usage</li>
      <li>Uploading your own model to Hugging Face Hub</li>
      <li>: LLM evaluation: perplexity, BLEU, ROUGE</li>
    </ul>
  );
  const RAG = (
    <ul type="square">
      <li>What is RAG?</li>
      <li>Difference between RAG and closed-book QA</li>
      <li>Document loading and splitting</li>
      <li>Embedding creation and storage</li>
      <li>Vector search with FAISS/ChromaDB</li>
      <li>Connecting RAG with LangChain</li>
      <li>RAG with OpenAI embeddings</li>
      <li>Case study: document assistant with PDFs</li>
       <li>Hands-on project: PDF-based chatbot</li>
    </ul>
  );
  


  const items = [
    {
      title: "Python",
      content: PythonContent,
    },
    {
      title: "Mathematics for Machine Learning",
      content: Mathematics_ml,
    },
    {
      title: "Statistics and Probability",
      content: Statisticssyllabus,
    },
    {
      title: "SQL (Structred query language)",
      content: SQL,
    },
    {
      title: "Introduction to Machine Learning",
      content: ML,
    },
    {
      title: "Power BI",
      content: PowerBI,
    },
    {
      title: "Deep Learning Essentials",
      content: DLE,
    },
    {
      title: "Natural Language Processing (NLP)",
      content: NLP,
    },
    {
      title: "Transformers and LLMs",
      content: TLLMS,
    },
    {
      title: "Prompt Engineering",
      content: PE,
    },
    {
      title: "Tools & Libraries (LangChain ,openAI API, Hugging Face)",
      content: TL,
    },
    {
      title: "Retrieval-Augmented Generation (RAG)",
      content: RAG,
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
      <p style={{ fontSize: "18px", fontWeight: "50"}}>
        You will be exposed to the following content in Data Scrience with Gen. AI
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
