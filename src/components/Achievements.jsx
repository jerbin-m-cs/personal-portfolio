
import { motion } from "framer-motion";
import achievements from "../data/achievements";

function Achievements() {
  return (
    <section className="achievements-section" id="achievements">
      <div className="achievements-container">
        
<motion.div
  className="achievements-heading"
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  <span className="section-label">
    06 <span className="label-divider">/</span> ACHIEVEMENTS
  </span>

  <h2>
    My <span className="heading-highlight">Achievements.</span>
  </h2>

  <p>
    Moments of hard work, learning, and accomplishments
    that mark my journey.
  </p>
</motion.div>


        <div className="achievements-grid">
          {achievements.map((item, index) => (
            <motion.article
              className="achievement-card"
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
            >
              <div className="achievement-image">
                <img src={item.image} alt={item.title} />
                <span className="achievement-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="achievement-content">
                <div className="achievement-meta">
                  <span>ACADEMIC ACHIEVEMENT</span>
                  <span>{item.year}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
