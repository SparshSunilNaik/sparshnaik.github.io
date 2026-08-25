import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../types'
import { GithubIcon } from '../common/Icons'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './AdditionalProjects.css'

interface Props {
  projects: Project[]
}

const CATEGORIES = ['All', 'Autonomous Systems', 'AI Systems', 'Deep Learning', 'Reinforcement Learning', 'Computer Vision', 'IoT']

export default function AdditionalProjects({ projects }: Props) {
  const [selectedCat, setSelectedCat] = useState('All')

  const filtered = selectedCat === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCat)

  return (
    <section className="additional-projects section-padding" id="additional-work">
      <div className="container">
        {/* Chapter Header */}
        <motion.div
          className="chapter-header"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <motion.span className="chapter-number" variants={fadeUp}>
            02 — Additional Systems
          </motion.span>
          <motion.h2 className="chapter-title" variants={fadeUp}>
            Supporting Engineering &amp; Prototypes
          </motion.h2>
          <motion.p className="chapter-desc" variants={fadeUp}>
            Experiments in embedded machine learning, computer vision architectures,
            domain generalization, and local AI agent tooling.
          </motion.p>
        </motion.div>

        {/* Filter Pills */}
        <div className="additional-filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`additional-filter-pill ${selectedCat === cat ? 'additional-filter-pill--active' : ''}`}
              onClick={() => setSelectedCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          className="additional-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          key={selectedCat}
        >
          {filtered.map((project) => (
            <motion.div key={project.id} className="additional-card" variants={fadeUp}>
              <div className="additional-card__top">
                <div className="additional-card__meta">
                  <span className="additional-card__category">{project.category}</span>
                  {project.status && (
                    <span className="additional-card__status">{project.status}</span>
                  )}
                </div>
                <span className="additional-card__year">{project.year}</span>
              </div>

              <h3 className="additional-card__title">{project.title}</h3>
              {project.subtitle && (
                <p className="additional-card__subtitle">{project.subtitle}</p>
              )}

              <p className="additional-card__summary">{project.summary}</p>

              <div className="additional-card__tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="apple-tag">
                    {tag}
                  </span>
                ))}
              </div>

              {project.githubUrl && (
                <div className="additional-card__footer">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-btn-ghost"
                  >
                    <GithubIcon size={14} />
                    <span>View on GitHub</span>
                    <ArrowUpRight size={13} className="arrow-icon" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
