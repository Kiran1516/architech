import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-unique">
      <div className="footer-container">
        
        {/* Branding Section */}
        <div className="footer-brand-section">
          <h2 className="footer-logo">ARCHITECH</h2>
          <p className="footer-description">
            From site discovery and feasibility analysis to delivery, handover, 
            and performance tracking — ARCHITECH connects every phase of 
            property development in one intelligent platform.
          </p>
          <div className="footer-social-icon">
             <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
             </a>
          </div>
        </div>

        {/* Integration Section (Clean Version) */}
        <div className="footer-integration-section">
          <h4 className="integration-title">WORKS WITH YOUR EXISTING CONSTRUCTION STACK</h4>
          <p className="integration-subtitle">
            Archie is the intelligence layer on top of the tools you already use — 
            connecting data across your construction stack to deliver smarter decisions.
          </p>
          {/* Stack Grid removed as requested */}
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="footer-bottom-content">
          <p>© 2025 ARCHITECH. All rights reserved.</p>
          <div className="location-labels">
            <span>SINGAPORE | UAE | AUSTRALIA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;