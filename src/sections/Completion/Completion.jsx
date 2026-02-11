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
          <h2 className="main-title">Close the loop on development performance.</h2>
          <p className="main-subtitle">
            Finalize projects with precision and turn every data point from the 
            construction phase into intelligence for your next acquisition.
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
              <motion.li variants={fadeInUp}>Handover & close-out management</motion.li>
              <motion.li variants={fadeInUp}>Defects & DLP tracking</motion.li>
              <motion.li variants={fadeInUp}>Performance analytics</motion.li>
              <motion.li variants={fadeInUp}>Continuous improvement loops</motion.li>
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
              Transition seamlessly from construction to operation while 
              capturing the critical insights needed to optimize future project margins.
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