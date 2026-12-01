
import { motion } from "framer-motion";
import skills from "../data/skills";

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <span className="section-label">03 / MY EXPERTISE</span>
        <h2>
          Skills & <span>Technologies.</span>
        </h2>
        <p>
          Technologies and skills I'm learning and using to build
          practical solutions.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((group, index) => (
          <motion.div
            className="skill-card"
            key={group.category}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{ y: -10, scale: 1.02 }}
          >
            <div className="skill-card-top">
              <span>0{index + 1}</span>
              <span className="skill-symbol">✦</span>
            </div>

            <h3>{group.category}</h3>

            <div className="skill-items">
              {group.items.map((item) => (
                <span key={item} className="skill-item">
                  {item}
                </span>
              ))}
            </div>

            <div className="skill-card-line"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
