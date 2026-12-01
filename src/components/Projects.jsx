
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
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
          >

            <div className="project-top">
              <span className="project-number">
                PROJECT / {project.number}
              </span>

              <span className="project-status">
                {project.status}
              </span>
            </div>

            <div className="project-title-row">
              <h3>{project.name}</h3>
              <span className="project-arrow">↗</span>
            </div>

            <span className="project-category">
              {project.category}
            </span>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-footer">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                EXPLORE REPOSITORY <span>↗</span>
              </a>

              <span className="project-index">
                {project.number} / {String(projects.length).padStart(2, "0")}
              </span>
            </div>

          </motion.article>
        ))}
      </div>

    </section>
  );
}

export default Projects;
