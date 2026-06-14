import { motion } from 'framer-motion'
import { projects } from '../../data/content'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './Projects.css'

function padNumber(n: number): string {
  return String(n).padStart(2, '0')
}

export default function Projects() {
  return (
    <section className="projects" id="work">
      <div className="container">
        <motion.div
          className="projects__header"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-label" variants={fadeUp}>
            Selected Work
          </motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            Projects
          </motion.h2>
          <motion.p className="section-subtitle" variants={fadeUp}>
            A selection of engineering work spanning AI systems, robotics,
            research, and infrastructure.
          </motion.p>
        </motion.div>

        <motion.div
          className="projects__list"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              id={`project-${project.id}`}
              className="project-card"
              variants={fadeUp}
            >
              <div className="project-card__top-bar">
                <span className="project-card__number">{padNumber(index + 1)}</span>
                <div className="project-card__links">
                  <a
                    href={project.githubUrl}
                    className="project-card__link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub <span className="project-card__link-arrow">↗</span>
                  </a>
                  {project.caseStudyUrl && (
                    <a
                      href={project.caseStudyUrl}
                      className="project-card__link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Project <span className="project-card__link-arrow">↗</span>
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__summary">{project.summary}</p>

              <div className="project-card__tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-card__tag">{tag}</span>
                ))}
              </div>

              <div className="project-card__details">
                <div className="project-card__detail">
                  <span className="project-card__detail-label">Problem</span>
                  <p className="project-card__detail-text">{project.problem}</p>
                </div>
                <div className="project-card__detail">
                  <span className="project-card__detail-label">Approach</span>
                  <p className="project-card__detail-text">{project.approach}</p>
                </div>
                <div className="project-card__detail">
                  <span className="project-card__detail-label">Outcome</span>
                  <p className="project-card__detail-text">{project.outcome}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
