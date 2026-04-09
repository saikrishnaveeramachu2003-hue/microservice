"use client";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp
} from "react-icons/fa";

import "./Footer.css";

export default function Footer() {
  return (
    <div className="foo">
      <div className="container">
        <footer className="footer">

          {/* Quick Links */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <div className="footer-links">
              <Link href="/about-us">About Us</Link> |
              <Link href="/contact-us"> Contact Us</Link> |
              <Link href="/"> Terms & Conditions</Link> |
              <Link href="/"> Data Policy</Link> |
              <Link href="/"> Privacy Policy</Link> |
              <Link href="/"> Refund Policy</Link> |
              <Link href="/about-us"> Disclaimer</Link>
            </div>
          </div>

          {/* Interview Questions */}
          <div className="footer-section">
            <h3>Interview Questions</h3>
            <div className="footer-links">
              <Link href="/dotnet-fullstack-training">.Net Core</Link> |
              <Link href="/react-training"> Javascript</Link> |
              <Link href="/angular-training"> Angular</Link> |
              <Link href="/courses"> HTML</Link> |
              <Link href="/courses"> CSS</Link> |
              <Link href="/courses"> Bootstrap</Link> |
              <Link href="/courses"> MSSQL</Link> |
              <Link href="/java-fullstack-training"> Java</Link> |
              <Link href="/python-fullstack-training"> Python</Link>
            </div>
          </div>
           <div className="footer-section">
              <h3>Course Links</h3>
              <div className="footer-links">
                <a href="/java-fullstack-training">Java Full Stack</a> | <a href="/dotnet-fullstack-training">DotNet Full Stack</a> |
                <a href="/python-fullstack-training">Python Full Stack</a> | <a href="/testing-tools-training">Testing Tools</a> |
                <a href="/digital-marketing-training">Digital Marketing</a> | <a href="/angular-training">Angular</a> |
                <a href="/react-training">React</a> | <a href="/courses">Individual Courses</a> |
                <a href="/internship">Internship</a> | <a href="/workshops">Workshops</a>
              </div>
            </div>
          
            {/* Trending Courses */}
<div className="footer-section">
  <h3>Trending Courses</h3>
  <div className="footer-links">
    <Link href="/angular-training">Web Development</Link> | 
    <Link href="/dotnet-fullstack-training">C#.Net</Link> | 
    <Link href="/python-fullstack-training">Python</Link> | 
    <Link href="/java-fullstack-training">Java</Link> | 
    <Link href="/data-science-training">Data Science</Link> | 
    <Link href="/">AI & ML</Link> | 
    <Link href="/">SnowFlake</Link> | 
    <Link href="/aws-devops-training">AWS & DevOps</Link> | 
    <Link href="/azure-devops-training">Azure & DevOps</Link> | 
    <Link href="/courses">Power BI</Link> | 
    <Link href="/digital-marketing-training">Digital Marketing</Link> | 
    <Link href="/courses">HR Training</Link> | 
    <Link href="/">SAP</Link> | 
    <Link href="/">Scrum Master</Link> | 
    <Link href="/">Business Analyst</Link> | 
    <Link href="/">Tableau</Link> | 
    <Link href="/">Salesforce Training</Link> | 
    <Link href="/courses">Oracle DBA</Link> | 
    <Link href="/testing-tools-training">Software Testing</Link>
  </div>
</div>

          {/* Contact */}
          <div className="footer-section">
            <h3>Contact Us</h3>
            <div className="footer-contact">
              <a href="tel:+919866144861">
                <FaPhoneAlt /> +91 9866144861
              </a>

              <a href="mailto:info@yourdomain.com">
                <FaEnvelope /> info@yourdomain.com
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Hyderabad,India"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaMapMarkerAlt /> Hyderabad, India
              </a>

              <a
                href="https://wa.me/919160521572"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp /> Chat on WhatsApp
              </a>
            </div>
          </div>
        <div className="footer-credit">
  © {new Date().getFullYear()} Your Company. Built with <span>Sai Krishna Veeramachu</span>
</div>

        </footer>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">

        <a href="tel:+919866144861" className="call-btn">
          Call : +91 9866144861
        </a>

        <div className="footer-social">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
          <a href="https://wa.me/919866144861" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
            <FaYoutube />
          </a>
        </div>

        <div className="footer-actions">
          <button className="enquiry-btn" type="button">
            Enquiry
          </button>

          <a href="#" className="top-arrow-btn" aria-label="Back to top">
            <FaArrowUp />
          </a>
        </div>

      </div>
    </div>
  );
}