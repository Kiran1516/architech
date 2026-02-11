import React from "react";
import { motion } from "framer-motion";
import { useVoice } from "../../context/VoiceContext"; // Import your voice context
import "../Hero/Hero.css";

const Hero = () => {
  // Access global voice assistant state
  const { startCall, endCall, status, loading, err } = useVoice();
  const connected = status === "connected";

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    visible: { transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-overlay"></div>

        <motion.div 
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 className="hero-title" variants={fadeInUp}>
            Meet Archie.
          </motion.h1>

          <motion.h2 className="hero-subtitle-title" variants={fadeInUp}>
            A builder's best friend.
          </motion.h2>

          <motion.p className="hero-subtitle" variants={fadeInUp}>
            Real-time intelligence for estimating, commercial control, and delivery.
          </motion.p>

          <motion.button 
            className={`hero-btn ${connected ? 'active-call' : ''}`}
            onClick={connected ? endCall : startCall}
            disabled={loading}
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? "Connecting..." : connected ? "End Call" : "Ask Archie..."}
          </motion.button>

          {/* Status feedback */}
          {err && <p className="error-text" style={{ color: 'crimson', marginTop: '15px' }}>{err}</p>}
        </motion.div>
      </section>
    </div>
  );
};

export default Hero;