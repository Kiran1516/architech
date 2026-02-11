import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    /* The ID below is what connects to your Navbar 'Get Access' link */
    <section id="contact-section" className="contact-section">
      <div className="contact-container">
        <span className="contact-label">CONTACT</span>
        <h2 className="contact-title">
          Ready to <span className="highlight-text">amplify</span> your team?
        </h2>
        <p className="contact-subtitle">
          Get in touch to see how ARCHIE can transform your commercial workflows.
        </p>
        
        <a href="mailto:hello@archietech.co" className="contact-button">
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
          hello@archietech.co
        </a>
      </div>
    </section>
  );
};

export default Contact;