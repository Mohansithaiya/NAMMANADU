import "./LandingPage.css";
import Navbar from "../components/Navbar";

import { motion } from "framer-motion";

import { Link } from "react-router-dom";

import tnMap from "../assets/tn-map.png";

function LandingPage() {

  return (

    <>

      <Navbar />

      <div className="alert-bar">

  <div className="alert-track">

    <span>
      🟢 Chennai: Safe Zone
    </span>

    <span>
      🟡 Coimbatore: Heavy Traffic
    </span>

    <span>
      🔴 Madurai: Flood Alert
    </span>

    <span>
      🟢 Salem: Emergency Services Active
    </span>

    <span>
      🚨 1,284 Active Citizen Reports
    </span>

  </div>

</div>

      <div className="main-container" id="home">

        <div className="grid-bg"></div>

        <div className="particles"></div>

        {/* HERO SECTION */}

        <section className="hero-section">

          {/* LEFT MAP */}

          <motion.div
            className="hero-left"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <img
              src={tnMap}
              alt="Tamil Nadu Map"
              className="tn-map"
            />

          </motion.div>

          {/* CENTER CONTENT */}

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <h1 className="title">
              NAMMANADU
            </h1>

            <h2 className="tamil-title">
              நம்மநாடு
            </h2>

            <p className="subtitle">
              Smart Citizen Assistance
              <br />
              & Emergency Response Platform
            </p>

            {/* BUTTONS */}

            <div className="button-group">

              <Link
                to="/login"
                className="primary-btn"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="secondary-btn"
              >
                Signup
              </Link>

            </div>

          </motion.div>

          {/* RIGHT DASHBOARD */}

          <motion.div
            className="hero-dashboard"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <div className="live-card">

              <div className="live-status">

                <div className="live-dot"></div>

                <span>LIVE</span>

              </div>

              <h3>Emergency Reports</h3>

              <h1>1,284</h1>

              <h2>Active Cases</h2>

            </div>

            <div className="mini-stats">

              <div className="mini-card">

                <h4>AI Accuracy</h4>

                <h2>98.2%</h2>

                <p>System Performance</p>

              </div>

              <div className="mini-card">

                <h4>Avg Response</h4>

                <h2>4 mins</h2>

                <p>Emergency Dispatch</p>

              </div>

            </div>

          </motion.div>

        </section>

        {/* SERVICES SECTION */}

        <motion.section
          className="services-section"
          id="services"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            Smart Government Services
          </h2>

          <p className="section-subtitle">
            AI-powered governance platform
            for Tamil Nadu citizens.
          </p>

          <div className="card-grid">

            <div className="pro-card">

              <h3>AI Assistant</h3>

              <p>
                Instant government help and
                multilingual guidance anytime.
              </p>

            </div>

            <div className="pro-card">

              <h3>Emergency Support</h3>

              <p>
                Real-time emergency reporting
                and rapid response coordination.
              </p>

            </div>

            <div className="pro-card">

              <h3>Complaint Tracking</h3>

              <p>
                Submit and monitor complaints
                with live updates.
              </p>

            </div>

          </div>

        </motion.section>

        {/* WHY NAMMANADU SECTION */}

        <motion.section
          className="why-section"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            Why NAMMANADU?
          </h2>

          <p className="section-subtitle">
            Building the future of smart governance
            for every citizen.
          </p>

          <div className="card-grid">

            <div className="service-card">

              <h3>
                ⚡ Faster Complaint Resolution
              </h3>

              <p>
                AI-powered prioritization and
                smart routing for rapid issue solving.
              </p>

            </div>

            <div className="service-card">

              <h3>
                🧠 Intelligent Governance
              </h3>

              <p>
                Real-time analytics and predictive
                monitoring across Tamil Nadu.
              </p>

            </div>

            <div className="service-card">

              <h3>
                🔒 Transparent Tracking
              </h3>

              <p>
                Citizens can monitor every complaint
                and service update instantly.
              </p>

            </div>

            <div className="service-card">

              <h3>
                🚨 Emergency Response
              </h3>

              <p>
                Smart emergency escalation and
                AI-assisted response coordination.
              </p>

            </div>

          </div>

        </motion.section>

        {/* FOOTER */}

        <footer className="footer">

          <h2>NAMMANADU</h2>

          <p>
            AI-Powered Smart Governance Platform
            for Tamil Nadu.
          </p>

          <div className="footer-links">

            <a href="#home">Home</a>

            <a href="#services">Services</a>

            <a href="#track">Track</a>

            <a href="#schemes">Schemes</a>

          </div>

          <p className="footer-copy">
            © 2026 NAMMANADU. All Rights Reserved.
          </p>

        </footer>

      </div>

    </>

  );
}

export default LandingPage;