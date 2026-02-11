import React from "react";
import { motion } from "framer-motion";
import { useVoice } from "../../context/VoiceContext"; 
import "./Execution.css"; 
// Direct import ensures the correct image is bundled and used
import executionImg from "../../assets/Execution.png";

const Execution = () => {
  const { startCall, endCall, status, loading } = useVoice();
  const connected = status === "connected";

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="page-wrapper">
      

      <section className="content-container">
        <motion.div className="header-text" initial="hidden" whileInView="visible" variants={fadeInUp}>
          <h2 className="main-title">Where strategy becomes reality — fully connected and fully controlled.</h2>
          <p className="main-subtitle">
            This is where ArchieTech is already live and delivering value today.
All execution systems operate as one intelligent platform, not disconnected tools.
          </p>
        </motion.div>

        <div className="discovery-grid">
          {/* Inline style overrides CSS conflicts and correctly displays Execution.png */}
          <motion.div 
            className="image-frame execution-image-frame-unique"
            style={{ 
              backgroundImage: `url(${executionImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          />

          <div className="achievements-content">
            <h3>What Archie Achieves</h3>
            <ul className="feature-list">
              <li>Detailed costing, estimating, and budget control</li>
              <li>BOQs, contracts, scopes of work, and procurement workflows</li>
              <li>Construction planning, scheduling, and progress tracking</li>
              <li>Real-time visibility into cost movements, variations, and risks</li>
              <li>Centralised data across commercial, project, and delivery teams</li>
            </ul>
          </div>
        </div>

        <div className="bottom-cta-section">
          <div className="outcome-box-wide">
            <span className="label">Outcome</span>
            <p>Projects are delivered with clarity, accountability, and margin control, reducing leakage, delays, and surprises.</p>
          </div>

          <button 
            className={`get-access-btn ${connected ? 'active-call' : ''}`}
            onClick={connected ? endCall : startCall}
            disabled={loading}
          >
            {loading ? "..." : connected ? "End Call" : "Ask Archie..."}
          </button>
        </div>
      </section>
    </div>
  );
};

export default Execution;