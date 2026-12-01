
import { motion } from "framer-motion";
import experience from "../data/experience";

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-heading">
        <span className="section-label">05 / MY JOURNEY</span>
        <h2>
          Experience & <span>Growth.</span>
        </h2>
        <p>
          Learning through real projects, internships, and practical
          experiences.
        </p>
      </div>

      <div className="experience-timeline">
        {experience.map((item, index) => (
          <motion.article
            className="experience-card"
            key={item.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="timeline-dot"></div>

            <div className="experience-card-top">
              <span>{item.duration}</span>
              <span className="experience-type">{item.type}</span>
            </div>

            <h3>{item.role}</h3>
            <h4>{item.company}</h4>

            <p>{item.description}</p>

            <div className="experience-technologies">
              {item.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
