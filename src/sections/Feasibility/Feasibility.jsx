import React from "react";
import { motion } from "framer-motion";
import { useVoice } from "../../context/VoiceContext"; // Import the voice hook
import "../Feasibility/Feasibility.css";

const Feasibility = () => {
  // Pull global voice state from Context
  const { startCall, endCall, status, loading, err } = useVoice();
  const connected = status === "connected";

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    visible: { transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="page-wrapper">
      <header className="dark-header">
        <motion.h1 initial="hidden" animate="visible" variants={fadeInUp}>
          
        </motion.h1>
      </header>

      <section className="content-container" style={{ maxWidth: '1400px' }}>
        {/* Top: Title & Subtitle */}
        <motion.div 
          className="header-text"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 className="main-title" variants={fadeInUp}>
            Turn opportunities into confident investment decisions.
          </motion.h2>
          <motion.p className="main-subtitle" variants={fadeInUp}>
            Instantly run complex financial models and stress-test scenarios to 
            validate the commercial viability of any site in seconds.
          </motion.p>
        </motion.div>

        {/* Middle: Wide Image (Left) + Achievements List (Right) */}
        <div className="discovery-grid">
          <motion.div 
            className="image-frame feasibility-bg"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          />

          <div className="achievements-content">
            <motion.h3 initial="hidden" whileInView="visible" variants={fadeInUp}>
              What Archie Achieves
            </motion.h3>
            <motion.ul 
              className="feature-list"
              initial="hidden"
              whileInView="visible"
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            >
              <motion.li variants={fadeInUp}>Generates automated feasibility models with instant calculations</motion.li>
              <motion.li variants={fadeInUp}>Projects detailed cost, revenue, and margin expectations</motion.li>
              <motion.li variants={fadeInUp}>Performs risk and sensitivity analysis for various market conditions</motion.li>
              <motion.li variants={fadeInUp}>Produces professional, investment-ready reports for stakeholders</motion.li>
            </motion.ul>
          </div>
        </div>

        {/* Bottom Section: Outcome + Voice-Enabled Button */}
        <div className="bottom-cta-section">
          <motion.div 
            className="outcome-box-wide"
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp}
          >
            <span className="label">Outcome</span>
            <p>
              Eliminate guesswork and manual spreadsheets, moving from raw data 
              to bankable investment intelligence with total precision.
            </p>
          </motion.div>

          <motion.button 
            className={`get-access-btn ${connected ? 'active-call' : ''}`}
            onClick={connected ? endCall : startCall}
            disabled={loading}
            initial="hidden"
            whileInView="visible"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            variants={fadeInUp}
          >
            {loading ? "Connecting..." : connected ? "End Call" : "Ask Archie..."}
          </motion.button>

          {/* Error display if the call fails */}
          {err && <p className="error-text" style={{ color: 'crimson', marginTop: '10px', fontSize: '14px' }}>{err}</p>}
        </div>
      </section>
    </div>
  );
};

export default Feasibility;