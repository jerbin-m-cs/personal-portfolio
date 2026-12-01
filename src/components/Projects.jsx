
import { motion } from "framer-motion";
import projects from "../data/projects";

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <span className="section-label">04 / SELECTED WORK</span>
        <h2>
          Projects that bring ideas <span>to life.</span>
        </h2>
        <p>
          A collection of experiments, practical solutions, and
          technologies I've explored.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{ y: -10 }}
          >
            <div className="project-visual">
              <span className="project-number">
                {project.number}
              </span>
              <div className="project-orb"></div>
              <span className="project-category">
                {project.category}
              </span>
            </div>

            <div className="project-content">
              <div className="project-status">
                {project.status}
              </div>

              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Repository ↗
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
