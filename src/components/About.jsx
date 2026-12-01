
import { motion } from "framer-motion";
import personal from "../data/personal";

function About() {
  return (
    <section className="about-section" id="about">

      
<div className="about-heading">
  <span className="section-label">
    02 / ABOUT ME
  </span>

  <h2>
    A little about
    <span className="heading-highlight"> my journey.</span>
  </h2>
</div>


      <div className="about-grid">

        {/* FUTURISTIC PROFILE CARD */}

        <motion.div
          className="profile-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <div className="profile-card-top">
            <span className="profile-label">PERSONAL PROFILE</span>

            <span className="profile-status">
              <span className="status-dot"></span>
              ONLINE
            </span>
          </div>

          <div className="profile-visual">

            <div className="profile-grid"></div>
            <div className="profile-glow"></div>

            <div className="profile-photo">
              <img
                src="about/about_jer.png"
                alt="Jerbin M"
              />
            </div>

            <div className="photo-frame frame-top"></div>
            <div className="photo-frame frame-bottom"></div>

            <span className="visual-index"></span>
            <span className="visual-coordinate"></span>

          </div>

          <div className="profile-info">
            <h3>{personal.name}</h3>
            <p>{personal.role}</p>
          </div>

          <div className="profile-divider"></div>

          <div className="profile-details">

            <div className="profile-detail">
              <span>EDUCATION</span>
              <p>{personal.education}</p>
            </div>

            <div className="profile-detail">
              <span>INSTITUTION</span>
              <p>{personal.institution}</p>
            </div>

            <div className="profile-detail">
              <span>CURRENT STATUS</span>
              <p>{personal.currentStatus}</p>
            </div>

          </div>

          <div className="profile-card-footer">
            <span>JERBIN.M</span>
            <span>CREATING THE FUTURE ↗</span>
          </div>

        </motion.div>

        {/* ABOUT CONTENT */}

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >

          <span className="about-kicker">WHO AM I?</span>

          <h3>
            Turning curiosity into
            <span> creativity.</span>
          </h3>

          <p>{personal.about}</p>

          <p>{personal.description}</p>

          <div className="focus-heading">
            AREAS OF INTEREST
          </div>

          <div className="focus-list">
            {personal.focusAreas.map((area) => (
              <span key={area} className="focus-tag">
                <span>✦</span> {area}
              </span>
            ))}
          </div>

          <a href="#projects" className="about-link">
            EXPLORE MY WORK ↗
          </a>

        </motion.div>

      </div>

    </section>
  );
}

export default About;
