import React from "react";
import { motion } from "framer-motion";
import { useVoice } from "../../context/VoiceContext"; 
import "./Completion.css";

const Completion = () => {
  const { startCall, endCall, status, loading } = useVoice();
  const connected = status === "connected";

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="page-wrapper">
      <header className="dark-header">
        <motion.h1 initial="hidden" animate="visible" variants={fadeInUp}>
         
        </motion.h1>
      </header>

      <section className="content-container" style={{ maxWidth: '1400px' }}>
        {/* Header Text Section */}
        <motion.div 
          className="header-text"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="main-title">Projects don’t end at handover — intelligence shouldn’t either.</h2>
          <p className="main-subtitle">
            Archie stays active after completion, ensuring accountability, learning, and long-term value.
          </p>
        </motion.div>

        {/* The Grid: Image (Left) + Achievements (Right) */}
        <div className="discovery-grid">
          <motion.div 
            className="image-frame completion-image-unique"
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
              <motion.li variants={fadeInUp}>Structured handover and close-out management</motion.li>
              <motion.li variants={fadeInUp}>Defects tracking and defects liability period (DLP) oversight</motion.li>
              <motion.li variants={fadeInUp}>HR and team performance analytics</motion.li>
              <motion.li variants={fadeInUp}>Identification of delivery bottlenecks and best practices</motion.li>
              <motion.li variants={fadeInUp}>Feedback loops that improve future projects automatically</motion.li>
            </motion.ul>
          </div>
        </div>

        {/* Bottom Section: Outcome + Button */}
        <div className="bottom-cta-section">
          <motion.div 
            className="outcome-box-wide"
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp}
          >
            <span className="label">Outcome</span>
            <p>
              Every completed project becomes data for the next one, creating a continuously improving development engine.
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
            {loading ? "..." : connected ? "End Call" : "Ask Archie..."}
          </motion.button>
        </div>
      </section>
    </div>
  );
};

export default Completion;