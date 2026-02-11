import React from "react";
import { motion } from "framer-motion";
import { useVoice } from "../../context/VoiceContext"; // Import the voice hook
import "../SiteDiscovery/SiteDiscovery.css";

const SiteDiscovery = () => {
  // Access global voice assistant state and functions
  const { startCall, endCall, status, loading, err } = useVoice();
  const connected = status === "connected";

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="page-wrapper">
      <section className="content-container">
        {/* Top: Title & Subtitle */}
        <motion.div 
          className="header-text"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
        >
          <motion.h2 className="main-title" variants={fadeInUp}>
            Find the right sites before the market does.
          </motion.h2>
          <motion.p className="main-subtitle" variants={fadeInUp}>
            Archie continuously scans real-world signals to uncover development 
            opportunities early — long before they appear on traditional channels.
          </motion.p>
        </motion.div>

        {/* Middle: Image (Left) + List (Right) */}
        <div className="discovery-grid">
          <motion.div 
            className="image-frame"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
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
              <motion.li variants={fadeInUp}>Monitors rezoning proposals, planning authority changes, and government policies</motion.li>
              <motion.li variants={fadeInUp}>Tracks infrastructure signals such as new train lines, roads, hospitals, and utilities</motion.li>
              <motion.li variants={fadeInUp}>Analyses location patterns, density potential, and historical outcomes</motion.li>
              <motion.li variants={fadeInUp}>Matches opportunities to your development strategy, margins, and risk appetite</motion.li>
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
              You move from reactive site buying to proactive, data-led acquisition, 
              gaining a decisive timing advantage in competitive markets.
            </p>
          </motion.div>

          {/* Connected Voice Button */}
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

          {/* Feedback for user errors or connectivity issues */}
          {err && <p className="error-text" style={{ color: 'crimson', marginTop: '10px', fontSize: '14px' }}>{err}</p>}
        </div>
      </section>
    </div>
  );
};

export default SiteDiscovery;