import { useState } from "react";

function Coursecurriculum6() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="curriculum">
        <div className="container">
          <h3>AWS & DevOps Real Time Course Curriculum</h3>

          {/* 1 */}
          <div className="curriculum-item">
            <div className="curriculum-header" onClick={() => toggle(0)}>
              <span className="plus">{openIndex === 0 ? "−" : "+"}</span>
              <span className="title">
                Cloud Basics, Networking, Elastic Cloud
              </span>
            </div>

            {openIndex === 0 && (
              <div className="curriculum-body">
                <ul>
                  <li>
                    Introduction to Cloud Computing
                    <ul>
                      <li>What is Cloud Computing</li>
                      <li>Benefits of Cloud Computing</li>
                      <li>Cloud Service Offerings – IaaS, SaaS & PaaS</li>
                      <li>Cloud deployment models</li>
                      <li>Who should learn AWS</li>
                      <li>Opportunities & Job Roles in the cloud</li>
                      <li>AWS Suite</li>
                      <li>Virtualization in AWS</li>
                      <li>AWS vs Azure vs GCP</li>
                    </ul>
                  </li>

                  <li>
                    Networking Concepts
                    <ul>
                      <li>IP Address</li>
                      <li>VPC (Virtual Private Cloud)</li>
                      <li>Subnets</li>
                      <li>Route Table Configuration</li>
                      <li>Internet Gateway</li>
                      <li>Security Groups</li>
                      <li>Private & public subnets</li>
                      <li>Calculating CIDR Blocks</li>
                      <li>Elastic IPs & public IPs</li>
                      <li>NACLs</li>
                      <li>VPC Peering Connection</li>
                      <li>NAT Gateway</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* 2 */}
          <div className="curriculum-item">
            <div className="curriculum-header" onClick={() => toggle(1)}>
              <span className="plus">{openIndex === 1 ? "−" : "+"}</span>
              <span className="title">
                EBS, EFS, ELB, Auto Scaling, Auto Scaling with ELB
              </span>
            </div>

            {openIndex === 1 && (
              <div className="curriculum-body">
                <ul>
                  <li><b>Elastic Block Store (EBS)</b>
                    <ul>
                      <li>EBS Introduction</li>
                      <li>Volume Types</li>
                      <li>Creating Snapshots (Backups)</li>
                      <li>Restoring from Snapshots</li>
                      <li>Resizing Volumes</li>
                      <li>Migrating Volumes to Another Region</li>
                    </ul>
                  </li>

                  <li><b>Elastic File System (EFS)</b>
                    <ul>
                      <li>Introduction to EFS</li>
                      <li>Creating EFS file system</li>
                      <li>Mounting to multiple EC2 instances</li>
                      <li>FSx Introduction</li>
                      <li>Features of FSx</li>
                    </ul>
                  </li>

                  <li><b>Elastic Load Balancer (ELB)</b>
                    <ul>
                      <li>ELB introduction</li>
                      <li>Types of Load Balancers</li>
                      <li>Application Load Balancer</li>
                      <li>Classic Load Balancer</li>
                      <li>Network Load Balancer</li>
                      <li>Gateway Load Balancer</li>
                      <li>Weighted Routing</li>
                      <li>Sticky Session</li>
                    </ul>
                  </li>

                  <li><b>Auto Scaling</b>
                    <ul>
                      <li>Auto Scaling Introduction</li>
                      <li>Components of Auto scaling</li>
                      <li>Launch Configuration</li>
                      <li>Scaling Policies</li>
                    </ul>
                  </li>

                  <li><b>Auto Scaling with ELB</b>
                    <ul>
                      <li>Application ELB</li>
                      <li>Auto scaling</li>
                      <li>Dynamic Registration</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* 3 */}
          <div className="curriculum-item">
            <div className="curriculum-header" onClick={() => toggle(2)}>
              <span className="plus">{openIndex === 2 ? "−" : "+"}</span>
              <span className="title">
                IAM (Identity & Access Management), KMS(Key Management Service)
              </span>
            </div>

            {openIndex === 2 && (
              <div className="curriculum-body">
                <ul>
                  <li><b>IAM (Identity & Access Management)</b>
                    <ul>
                      <li>User & Service management</li>
                      <li>Managing Passwords Policies</li>
                      <li>Key Management Service</li>
                      <li>Managing Roles</li>
                      <li>Activating Multi-Factor Authentication</li>
                      <li>Identity Federation</li>
                      <li>Managing Programmatic Access</li>
                      <li>Writing Custom Policies</li>
                      <li>AWS CLI</li>
                      <li>AWS CLI Commands</li>
                    </ul>
                  </li>

                  <li><b>AWS CLI Commands</b>
                    <ul>
                      <li>What is KMS</li>
                      <li>Creating KMS key</li>
                      <li>Managing KMS admin and usage permissions</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* 4 */}
          <div className="curriculum-item">
            <div className="curriculum-header" onClick={() => toggle(3)}>
              <span className="plus">{openIndex === 3 ? "−" : "+"}</span>
              <span className="title">Databases, DMS</span>
            </div>

            {openIndex === 3 && (
              <div className="curriculum-body">
                <ul>
                  <li><b>Databases</b>
                    <ul>
                      <li>RDS Introduction</li>
                      <li>Redshift for DataWarehousing</li>
                      <li>NoSQL-DynamoDB</li>
                      <li>Taking Automated Backups</li>
                      <li>Migrating DB Across Regions</li>
                      <li>Dynamo DB Basics</li>
                      <li>Dynamo DB Creation and working</li>
                    </ul>
                  </li>

                  <li><b>DMS</b>
                    <ul>
                      <li>Local Database Configuration</li>
                      <li>RDS Configuration</li>
                      <li>Endpoint URLS</li>
                      <li>Migration Task</li>
                      <li>Migrating DB Across Regions</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* 5 */}
          <div className="curriculum-item">
            <div className="curriculum-header" onClick={() => toggle(4)}>
              <span className="plus">{openIndex === 4 ? "−" : "+"}</span>
              <span className="title">
                Route53, CloudFront, Simple Storage Services
              </span>
            </div>

            {openIndex === 4 && (
              <div className="curriculum-body">
                <ul>
                  <li><b>Route53 (DNS & Domain Registration)</b>
                    <ul>
                      <li>DNS Flow</li>
                      <li>Fundamentals of Route53</li>
                      <li>Registering A Domain</li>
                      <li>Creating Hosted Zones</li>
                      <li>Record Sets (A,AAAA,CNAME)</li>
                    </ul>
                  </li>

                  <li><b>CloudFront (Content Delivery Network)</b>
                    <ul>
                      <li>CDN</li>
                      <li>Gio restriction</li>
                      <li>Configuration</li>
                      <li>Routing policy</li>
                    </ul>
                  </li>

                  <li><b>S3 - Simple Storage Services</b>
                    <ul>
                      <li>Standard Storage</li>
                      <li>Standard-Infrequently Accessed</li>
                      <li>Reduced Redundancy</li>
                      <li>Encrypting Objects</li>
                      <li>Uploading deleting & downloading objects</li>
                      <li>Versioning</li>
                      <li>Lifecycle Management</li>
                      <li>Cross Region Replica</li>
                      <li>S3 Logging</li>
                      <li>Static Website Hosting</li>
                      <li>Cross-region Replication</li>
                      <li>Configuring Events</li>
                      <li>Glacier and Snowball</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* 6 */}
          <div className="curriculum-item">
            <div className="curriculum-header" onClick={() => toggle(5)}>
              <span className="plus">{openIndex === 5 ? "−" : "+"}</span>
              <span className="title">
                Elastic Beanstalk, CloudWatch, Simple Services
              </span>
            </div>

            {openIndex === 5 && (
              <div className="curriculum-body">
                <ul>
                  <li><b>Elastic Beanstalk</b>
                    <ul>
                      <li>Elastic Beanstalk Creation</li>
                      <li>Uploading Templates</li>
                      <li>View History</li>
                    </ul>
                  </li>

                  <li><b>Monitoring Cloud Watch</b>
                    <ul>
                      <li>Cloud Trail</li>
                      <li>Basic & Detailed Monitoring</li>
                      <li>Creating custom dashboards & widgets</li>
                      <li>Setting up alerts</li>
                      <li>Configuring events & rules</li>
                      <li>Setting alarms</li>
                      <li>EC2 actions</li>
                    </ul>
                  </li>

                  <li><b>Simple Services</b>
                    <ul>
                      <li>Simple Queue Service(SQS)</li>
                      <li>Simple Email Service(SES)</li>
                      <li>Simple Notification Service(SNS)</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* 7 */}
          <div className="curriculum-item">
            <div className="curriculum-header" onClick={() => toggle(6)}>
              <span className="plus">{openIndex === 6 ? "−" : "+"}</span>
              <span className="title">CloudFormation, Python</span>
            </div>

            {openIndex === 6 && (
              <div className="curriculum-body">
                <ul>
                  <li><b>Cloud Formation</b>
                    <ul>
                      <li>Stacks Creation</li>
                      <li>Stack Modifications</li>
                      <li>Launching Services</li>
                    </ul>
                  </li>

                  <li><b>Python</b>
                    <ul>
                      <li>Python Introduction</li>
                      <li>Basics of python</li>
                      <li>Variables, Data types and Operators</li>
                      <li>Python Functions</li>
                    </ul>
                  </li>

                  <li><b>Lambda Services</b>
                    <ul>
                      <li>EC2 Launching</li>
                      <li>Start and Stopping Servers</li>
                      <li>S3 Triggering using Lambda Function</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* 8 */}
          <div className="curriculum-item">
            <div className="curriculum-header" onClick={() => toggle(7)}>
              <span className="plus">{openIndex === 7 ? "−" : "+"}</span>
              <span className="title">Master DevOps</span>
            </div>

            {openIndex === 7 && (
              <div className="curriculum-body">
                <ul>
                  <li><b>Linux Commands</b>
                    <ul>
                      <li>About Linux</li>
                      <li>Linux Distributions</li>
                      <li>Linux Architecture</li>
                      <li>Basic Linux Commands</li>
                      <li>File Permission</li>
                      <li>Shell Scripting Introduction</li>
                      <li>Shell Scripting Basics</li>
                    </ul>
                  </li>

                  <li><b>Software Development Lifecycle</b>
                    <ul>
                      <li>About SDLC Process</li>
                      <li>Different SDLC Models</li>
                      <li>About Waterfall Model</li>
                      <li>Merits and Demerits of waterfall Model</li>
                      <li>About Agile Model</li>
                      <li>Merits and Demerits of Agile Model</li>
                      <li>Agile Execution Process</li>
                    </ul>
                  </li>

                  <li><b>Source Code Management</b>
                    <ul>
                      <li>About Version Control System</li>
                      <li>Central VCS vs. Distributed VCS</li>
                      <li>About Git Hub</li>
                      <li>Repository Creation</li>
                      <li>Git Lifecycle</li>
                      <li>git commands</li>
                      <li>git undo operations</li>
                      <li>git tags, clean, cherry-pick</li>
                      <li>git merge, rebase</li>
                      <li>git merge conflict</li>
                      <li>git PullRequest</li>
                      <li>git branching strategies</li>
                    </ul>
                  </li>

                  <li><b>Containerization Tool - Docker</b>
                    <ul>
                      <li>Docker Architecture</li>
                      <li>Docker Lifecycle</li>
                      <li>Docker Registry</li>
                      <li>Docker commands</li>
                      <li>Docker volumes vs bind mount</li>
                      <li>Docker file</li>
                      <li>Dockerfile instruction</li>
                      <li>Docker compose</li>
                      <li>Docker Network</li>
                      <li>Docker swarms cluster</li>
                    </ul>
                  </li>

                  <li><b>Configmanagement Tool - Ansible</b>
                    <ul>
                      <li>Ansible Architecture</li>
                      <li>Ansible Installation</li>
                      <li>Adhoc commands</li>
                      <li>Configure Master & Remote</li>
                      <li>Playbooks</li>
                      <li>Package installation & uninstallation</li>
                      <li>COPY Module</li>
                      <li>FETCH Module</li>
                      <li>File Module</li>
                      <li>Template Module.j2</li>
                      <li>Ansible Tags</li>
                      <li>Ansible Roles</li>
                    </ul>
                  </li>

                  <li><b>Orchestration Tool - Kubernetes</b>
                    <ul>
                      <li>K8S Architecture</li>
                      <li>Kubadm baremetal/Native installation</li>
                      <li>Kubernetes cluster configuration</li>
                      <li>Master-slave config</li>
                      <li>Kubernetes Deployment files</li>
                      <li>Pods creation</li>
                      <li>Service creation</li>
                      <li>Kubernetes Deployment Strategies</li>
                      <li>Ingress Rules Configuration</li>
                      <li>K8S-Dashboard Configuration</li>
                      <li>Custom Image Deployment</li>
                      <li>EKS on AWS Environment</li>
                    </ul>
                  </li>

                  <li><b>CI Tool Jenkins</b>
                    <ul>
                      <li>Jenkins configuration</li>
                      <li>Jenkins Jobs</li>
                      <li>Jenkins plugins</li>
                      <li>Master-Slave config in Jenkins</li>
                      <li>Chain Jobs Creations</li>
                      <li>Jenkins Pipelines</li>
                      <li>Jenkins-GitHub Integration</li>
                      <li>Jenkins-GitHub-Maven Integration</li>
                      <li>Jenkins-GITHUB-Maven-EC2 Integration</li>
                      <li>Jenkins-GITHUB-Docker, Ansible Integration</li>
                      <li>Scripted pipeline-Groovy</li>
                    </ul>
                  </li>

                  <li><b>A Build Tool Maven, MSBuild</b>
                    <ul>
                      <li>About Maven</li>
                      <li>About POM.xml</li>
                      <li>About Dependencies</li>
                      <li>About Artifacts</li>
                      <li>Maven Phases</li>
                    </ul>
                  </li>

                  <li><b>QA Tool - SonarQube</b>
                    <ul>
                      <li>SonarQube Installation</li>
                      <li>Executing Applications</li>
                      <li>Jenkins Integration with SonarQube</li>
                    </ul>
                  </li>

                  <li><b>Provisioning Tool - Terraform</b>
                    <ul>
                      <li>Basics of Terraform</li>
                      <li>End to End Application execution</li>
                      <li>Architecture Initialization</li>
                    </ul>
                  </li>
                </ul>
              </div>
            )}
          </div>

        </div>
      </div>

      <style>{`
        .curriculum {
          padding: 50px 0;
        }

        .curriculum h3 {
          color: #FD901d;
          font-weight:600;
          margin-bottom: 25px;
          font-size:26px;
        }

        /* Removed divider lines */
        .curriculum-item {
          padding: 14px 0;
        }

        .curriculum-header {
          display: flex;
          align-items: center;
          cursor: pointer;
          font-weight: 600;
        }

        .plus {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 2px solid #FD901D;
          color: #FD901d;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 15px;
          font-size: 18px;
        }

        .title {
          font-size: 15px;
        }

        .curriculum-body {
          margin-left: 45px;
          margin-top: 10px;
          font-size: 14px;
        }

        .curriculum-body ul {
          padding-left: 18px;
        }

        .curriculum-body ul ul {
          padding-left: 18px;
          margin-top: 6px;
        }
      `}</style>
    </>
  );
}

export default Coursecurriculum6;
