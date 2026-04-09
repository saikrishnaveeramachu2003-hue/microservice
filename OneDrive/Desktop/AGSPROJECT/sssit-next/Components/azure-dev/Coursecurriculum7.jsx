import { useState } from "react";

function Coursecurriculum7() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="container">
        <div className="dm-curriculum">
          <h2>Azure & DevOps Real Time Course Curriculum</h2>
          <p className="subtext">
            You will be exposed to the following Azure & DevOps training content
          </p>

          {/* 1 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(0)}>
              <span className="icon">{openIndex === 0 ? "−" : "+"}</span>
              <span className="dm-title">Cloud Basics, Networking & Azure</span>
            </div>

            {openIndex === 0 && (
              <div className="dm-body">
                <ul>
                  <li>Introduction To Cloud Computing</li>
                  <li>Types Of Cloud Computing</li>
                  <li>What Is Microsoft Azure?</li>
                  <li>Microsoft Azure Services</li>
                  <li>Azure Account Creation & Access</li>
                  <li>Azure Regions & Datacenters</li>
                  <li>Azure Resource Group & Subscription</li>
                  <li>ARM & Azure Resource Manager</li>
                  <li>Azure Storage Account</li>
                  <li>Blob, File, Queue & Table Storage</li>
                  <li>Azure Data Box & Azure CDN</li>
                </ul>
              </div>
            )}
          </div>

          {/* 2 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(1)}>
              <span className="icon">{openIndex === 1 ? "−" : "+"}</span>
              <span className="dm-title">Azure Virtual Machines & Compute</span>
            </div>

            {openIndex === 1 && (
              <div className="dm-body">
                <ul>
                  <li>Types of Azure Virtual Machines</li>
                  <li>Linux & Windows VM Creation</li>
                  <li>Data Disks & Network Interfaces</li>
                  <li>VM Scale Sets & Availability Sets</li>
                  <li>Snapshots & Custom Images</li>
                  <li>Backup, Restore & Site Recovery</li>
                  <li>Azure App Service</li>
                </ul>
              </div>
            )}
          </div>

          {/* 3 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(2)}>
              <span className="icon">{openIndex === 2 ? "−" : "+"}</span>
              <span className="dm-title">Azure Networking</span>
            </div>

            {openIndex === 2 && (
              <div className="dm-body">
                <ul>
                  <li>Azure Virtual Network (VNet)</li>
                  <li>VNet Peering & Gateways</li>
                  <li>IP Addressing & Routing</li>
                  <li>Subnets & Network Interfaces</li>
                  <li>Azure DNS</li>
                  <li>Network Security Groups (NSG)</li>
                </ul>
              </div>
            )}
          </div>

          {/* 4 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(3)}>
              <span className="icon">{openIndex === 3 ? "−" : "+"}</span>
              <span className="dm-title">
                Authentication, Authorization & Monitoring
              </span>
            </div>

            {openIndex === 3 && (
              <div className="dm-body">
                <ul>
                  <li>Authentication & Authorization</li>
                  <li>Azure Active Directory</li>
                  <li>RBAC, Roles & Custom Roles</li>
                  <li>MFA & SSPR</li>
                  <li>Hybrid Identity & AD Connect</li>
                  <li>Azure Metrics & Log Analytics</li>
                  <li>Alerts & Actions</li>
                </ul>
              </div>
            )}
          </div>

          {/* 5 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(4)}>
              <span className="icon">{openIndex === 4 ? "−" : "+"}</span>
              <span className="dm-title">Azure App & Container Services</span>
            </div>

            {openIndex === 4 && (
              <div className="dm-body">
                <ul>
                  <li>Azure App Service & App Service Plan</li>
                  <li>Azure Container Registry</li>
                  <li>Azure Kubernetes Service (AKS)</li>
                  <li>Deployment using VS Code & PowerShell</li>
                  <li>Deployment Slots & Encryption</li>
                  <li>Recovery Services Vault</li>
                </ul>
              </div>
            )}
          </div>

          {/* 6 */}
          <div className="dm-item">
            <div className="dm-header" onClick={() => toggle(5)}>
              <span className="icon">{openIndex === 5 ? "−" : "+"}</span>
              <span className="dm-title">Azure DevOps & Master DevOps</span>
            </div>

            {openIndex === 5 && (
              <div className="dm-body">
                <ul>
                  <li>Linux Basics & Shell Scripting</li>
                  <li>Git & GitHub Version Control</li>
                  <li>CI/CD with Jenkins</li>
                  <li>Docker, Kubernetes & Ansible</li>
                  <li>Terraform Modules & Workspaces</li>
                  <li>Azure Repos, Pipelines & Boards</li>
                  <li>SonarQube & Maven</li>
                  <li>End-to-End DevOps Implementation</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 30px;
        }

        .dm-curriculum {
          padding: 40px 0;
        }

        .dm-curriculum h2 {
          color: #fd901d;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .subtext {
          color: #555;
          margin-bottom: 25px;
          font-size: 14px;
        }

        .dm-item {
          padding: 14px 0;
        }

        .dm-header {
          display: flex;
          align-items: center;
          cursor: pointer;
          font-weight: 600;
          color: #fd901d;
        }

        .icon {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 2px solid #fd901d;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 14px;
          font-size: 18px;
        }

        .dm-title {
          font-size: 15px;
        }

        .dm-body {
          margin-left: 55px;
          margin-top: 10px;
          font-size: 14px;
          color: #333;
        }

        .dm-body ul {
          padding-left: 18px;
        }
      `}</style>
    </>
  );
}

export default Coursecurriculum7;
