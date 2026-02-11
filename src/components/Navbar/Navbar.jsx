import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      
      {/* LEFT SIDE: Brand + Product Links */}
      <div className="nav-left">
        <Link to="/" className="brand-link" onClick={handleHomeClick}>
          <span className="brand">architech.</span>
        </Link>
        <Link to="/site-discovery">Intelligent Site Discovery</Link>
        <Link to="/feasibility">Automated Feasibility</Link>
        <Link to="/execution">Connected Execution</Link>
        <Link to="/completion">Completion & Learning</Link>
      </div>

      {/* RIGHT SIDE: Home, Login, and Contact Link */}
      <div className="nav-right">
        <Link to="/" onClick={handleHomeClick}>Home</Link> 
        <button className="login-btn">Login</button>
        
        {/* Updated Button: Now links to #contact-section */}
        <a href="#contact-section" className="access-btn">
          Get access
        </a>
      </div>
    </nav>
  );
};

export default Navbar;