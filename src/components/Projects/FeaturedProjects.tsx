import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Cpu, ShieldAlert, Activity, Radio } from 'lucide-react'
import type { Project } from '../../types'
import { GithubIcon } from '../common/Icons'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './FeaturedProjects.css'

interface Props {
  projects: Project[]
  onSelectProject: (p: Project) => void
}

function getProjectIcon(id: string) {
  switch (id) {
    case 'cobot':
      return ShieldAlert
    case 'vla-robotics':
      return Cpu
    case 'gpu-autoscaling':
      return Activity
    case '5g-network-slicing':
      return Radio
    default:
      return Cpu
  }
}

export default function FeaturedProjects({ projects, onSelectProject }: Props) {
  return (
    <section className="featured-projects section-padding" id="work">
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
            01 — Selected Work
          </motion.span>
          <motion.h2 className="chapter-title" variants={fadeUp}>
            Flagship Engineering Systems
          </motion.h2>
          <motion.p className="chapter-desc" variants={fadeUp}>
            Deep dive into end-to-end architectures, perception-action pipelines,
            distributed GPU scheduling, and autonomous platforms.
          </motion.p>
        </motion.div>

        {/* Flagship Projects Showcase */}
        <div className="featured-projects__list">
          {projects.map((project, idx) => {
            const Icon = getProjectIcon(project.id)
            const isEven = idx % 2 === 1
            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                className={`flagship-card ${isEven ? 'flagship-card--reverse' : ''}`}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
              >
                {/* Content Side */}
                <div className="flagship-card__content">
                  <div className="flagship-card__meta">
                    <span className="flagship-card__num">0{idx + 1}</span>
                    <span className="flagship-card__category">{project.category}</span>
                    <span className="flagship-card__year">{project.year}</span>
                  </div>

                  <h3 className="flagship-card__title">{project.title}</h3>
                  {project.subtitle && (
                    <p className="flagship-card__subtitle">{project.subtitle}</p>
                  )}

                  <p className="flagship-card__summary">{project.summary}</p>

                  {/* Tags */}
                  <div className="flagship-card__tags">
                    {project.tags.slice(0, 5).map((tag) => (
                      <span key={tag} className="apple-tag">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 5 && (
                      <span className="apple-tag apple-tag-accent">
                        +{project.tags.length - 5} more
                      </span>
                    )}
                  </div>

                  {/* Action CTAs */}
                  <div className="flagship-card__actions">
                    <button
                      type="button"
                      className="apple-btn apple-btn-primary"
                      onClick={() => onSelectProject(project)}
                    >
                      <span>Explore architecture</span>
                      <ArrowRight size={14} />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="apple-btn apple-btn-secondary"
                      >
                        <GithubIcon size={14} />
                        <span>Code</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Visual Architecture Preview Side */}
                <div
                  className="flagship-card__preview"
                  onClick={() => onSelectProject(project)}
                >
                  <div className="flagship-preview-box">
                    <div className="flagship-preview-box__header">
                      <div className="flagship-preview-box__icon">
                        <Icon size={18} />
                      </div>
                      <span className="flagship-preview-box__title">
                        {project.headline || 'System Architecture'}
                      </span>
                      <span className="flagship-preview-box__badge">Click to Expand</span>
                    </div>

                    {/* Nodes Quick Flow */}
                    {project.deepDive?.architectureNodes && (
                      <div className="flagship-quick-flow">
                        {project.deepDive.architectureNodes.map((n, i) => (
                          <div key={n.id} className="flagship-flow-item">
                            <div className="flagship-flow-node">
                              <span className="flagship-flow-node__layer">{n.layer}</span>
                              <span className="flagship-flow-node__label">{n.label}</span>
                            </div>
                            {i < (project.deepDive?.architectureNodes?.length || 0) - 1 && (
                              <div className="flagship-flow-arrow">→</div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Verified Outcomes Highlight */}
                    {project.deepDive?.verifiedOutcomes && (
                      <div className="flagship-preview-metrics">
                        <div className="flagship-metric-dot" />
                        <span className="flagship-metric-text">
                          {project.deepDive.verifiedOutcomes[0]}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
