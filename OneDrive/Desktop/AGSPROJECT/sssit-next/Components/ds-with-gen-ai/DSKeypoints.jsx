function DSKeypoints() {
  return (
    <>
        <div className="keys">
  <div className="container">
    <div className="row">
      <div className="col-12">
        <h3>
          <b>Core Domains of Data Science</b>
        </h3>

        <section className="grid" aria-label="Data science categories">

          <article>
            <span>1. Data Acquisition and Preparation</span>
            <ul>
              <li>Collecting raw information from multiple sources such as databases, APIs, social media platforms, sensors, and websites.</li>
              <li>Cleaning and structuring the collected data to maintain accuracy, quality, and reliability for analysis.</li>
            </ul>
          </article>

          <article>
            <span>2. Data Analysis and Visualization</span>
            <ul>
              <li>Using analytical techniques and visualization tools like <code>Matplotlib</code>, <code>Tableau</code>, and <code>Power BI</code> to explore data patterns and trends.</li>
              <li>Creating graphs, dashboards, and charts to clearly communicate insights and findings.</li>
            </ul>
          </article>

          <article>
            <span>3. Statistical Modeling</span>
            <ul>
              <li>Applying statistical methods to evaluate data, test assumptions, and derive meaningful conclusions.</li>
              <li>Learning essential concepts such as probability theory, regression analysis, and statistical modeling.</li>
            </ul>
          </article>

          <article>
            <span>4. Machine Learning and Artificial Intelligence</span>
            <ul>
              <li>Developing intelligent models that allow computers to learn from data and generate predictions.</li>
              <li>Includes approaches such as supervised learning, unsupervised learning, and reinforcement learning.</li>
            </ul>
          </article>

          <article>
            <span>5. Big Data Technologies and Cloud Platforms</span>
            <ul>
              <li>Handling massive datasets using technologies like <code>Hadoop</code> and <code>Spark</code>.</li>
              <li>Utilizing cloud services such as <code>AWS</code>, <code>Azure</code>, and <code>Google Cloud</code> for scalable storage and processing.</li>
            </ul>
          </article>

          <article>
            <span>6. Data Engineering</span>
            <ul>
              <li>Creating efficient data pipelines that enable smooth data collection, processing, and accessibility.</li>
              <li>Managing ETL processes and database systems for reliable data storage and integration.</li>
            </ul>
          </article>

          <article>
            <span>7. Natural Language Processing (NLP)</span>
            <ul>
              <li>Enabling machines to understand and analyze human language through techniques like sentiment analysis and text classification.</li>
              <li>Common applications include chatbots, translation systems, and voice-enabled assistants.</li>
            </ul>
          </article>

          <article>
            <span>8. Deep Learning</span>
            <ul>
              <li>Applying advanced neural networks to solve complex problems such as image recognition and speech processing.</li>
              <li>Popular frameworks used include <code>TensorFlow</code> and <code>PyTorch</code>.</li>
            </ul>
          </article>

          <article>
            <span>9. Data Governance and Privacy</span>
            <ul>
              <li>Ensuring responsible handling of data while following privacy regulations such as <code>GDPR</code> and <code>CCPA</code>.</li>
              <li>Addressing ethical concerns like data bias, transparency, and accountability.</li>
            </ul>
          </article>

          <article>
            <span>10. Industry Domain Knowledge</span>
            <ul>
              <li>Combining technical expertise with industry-specific knowledge such as healthcare, finance, or marketing.</li>
              <li>This helps build practical and effective solutions for real-world business problems.</li>
            </ul>
          </article>

        </section>
      </div>
    </div>
  </div>
</div>

        <style>{`

        .keys ul{
          margin:1rem 0;
        }

        .keys{
            background: #f4f7fa;
        }

        .keys .container-fluid {
            width: 100%;
            padding: 20px;
            box-sizing: border-box;
        }

        .keys h3 {
            font-weight:600;
            text-align: center;
            margin-bottom: 30px;
            color: #fd901d;
            line-height: 28px;
            font-size:26px;
        }

        .keys span{
            color: #fd901d;
            font-weight: 600;
        }
            

        
        
        `}
        </style>
    

    </>
  );
}

export default DSKeypoints;