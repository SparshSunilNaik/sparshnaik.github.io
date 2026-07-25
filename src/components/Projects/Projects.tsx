import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../../data/content'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './Projects.css'

function padNumber(n: number): string {
  return String(n).padStart(2, '0')
}

const CATEGORIES = [
  'All',
  'Autonomous Systems',
  'Machine Learning',
  'Reinforcement Learning',
  'Deep Learning',
  'Computer Vision',
  'Systems',
  'IoT',
]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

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
            Engineering work spanning autonomous systems, AI research, cloud
            infrastructure, and applied machine learning.
          </motion.p>
        </motion.div>

        <motion.div
          className="projects__filters"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              variants={fadeUp}
              className={`projects__filter-btn ${activeCategory === cat ? 'projects__filter-btn--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
              type="button"
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="projects__list"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          key={activeCategory}
        >
          {filtered.map((project, index) => (
            <motion.article
              key={project.id}
              id={`project-${project.id}`}
              className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
              variants={fadeUp}
            >
              <div className="project-card__top-bar">
                <span className="project-card__number">{padNumber(index + 1)}</span>
                <div className="project-card__meta">
                  {project.category && (
                    <span className="project-card__category">{project.category}</span>
                  )}
                  {project.status && (
                    <span className="project-card__status">{project.status}</span>
                  )}
                  {project.year && (
                    <span className="project-card__year">{project.year}</span>
                  )}
                </div>
                <div className="project-card__links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      className="project-card__link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub <span className="project-card__link-arrow">↗</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      className="project-card__link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Demo <span className="project-card__link-arrow">↗</span>
                    </a>
                  )}
                  {project.documentationUrl && (
                    <a
                      href={project.documentationUrl}
                      className="project-card__link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Docs <span className="project-card__link-arrow">↗</span>
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__summary">{project.summary}</p>

              <div className="project-card__tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-card__tag">
                    {tag}
                  </span>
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

        {filtered.length === 0 && (
          <p className="projects__empty">No projects in this category.</p>
        )}
      </div>
    </section>
  )
}
