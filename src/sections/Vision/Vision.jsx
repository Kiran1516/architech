import "../Vision/Vision.css";

const Vision = () => {
  return (
    <div className="vision-page">
      <section className="vision-hero">
        <div className="vision-overlay"></div>
        
        <div className="vision-content">
          
          <h1 className="vision-title">The Bigger Vision</h1>
          
          <div className="vision-description">
            <p className="vision-lead">
              ArchieTech is not just software.
            </p>
            <p className="vision-main-text">
              It is the <strong>operating system for next-generation property development</strong> — 
              connecting decisions, delivery, and learning into a single intelligent lifecycle.
            </p>
          </div>
        </div>
      </section>

      <section className="vision-mission">
        <div className="mission-container">
          <h2 className="mission-header">
            From site discovery to close-out, <br />
            Archie helps teams:
          </h2>
          
          <div className="mission-grid">
            <div className="mission-card">
              <span className="mission-num">01</span>
              <h3>Decide earlier</h3>
            </div>
            <div className="mission-card">
              <span className="mission-num">02</span>
              <h3>Deliver smarter</h3>
            </div>
            <div className="mission-card">
              <span className="mission-num">03</span>
              <h3>Protect margins</h3>
            </div>
            <div className="mission-card">
              <span className="mission-num">04</span>
              <h3>Continuously improve performance</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Vision;