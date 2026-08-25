import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, FileText, CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react'
import type { Project } from '../../types'
import { GithubIcon } from '../common/Icons'
import ArchitectureDiagram from '../ArchitectureDiagram/ArchitectureDiagram'
import { backdropVariants, modalVariants } from '../../utils/animations'
import './ProjectDeepDive.css'

interface Props {
  project: Project | null
  onClose: () => void
}

export default function ProjectDeepDive({ project, onClose }: Props) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (project) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project || !project.deepDive) return null

  const { deepDive } = project

  return (
    <AnimatePresence>
      <div className="deepdive-overlay" role="dialog" aria-modal="true" aria-labelledby="deepdive-title">
        {/* Backdrop */}
        <motion.div
          className="deepdive-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div
          className="deepdive-modal"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Top Bar */}
          <div className="deepdive-topbar">
            <div className="deepdive-topbar__meta">
              <span className="deepdive-topbar__category">{project.category}</span>
              <span className="deepdive-topbar__dot">·</span>
              <span className="deepdive-topbar__year">{project.year}</span>
            </div>
            <button
              className="deepdive-close-btn"
              onClick={onClose}
              aria-label="Close deep dive"
              type="button"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Body */}
          <div className="deepdive-content">
            {/* Header */}
            <div className="deepdive-header">
              <h2 id="deepdive-title" className="deepdive-title">
                {project.title}
              </h2>
              {project.subtitle && (
                <p className="deepdive-subtitle">{project.subtitle}</p>
              )}

              {/* Action Links */}
              <div className="deepdive-actions">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-btn apple-btn-secondary"
                  >
                    <GithubIcon size={15} />
                    <span>View Repository</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
                {project.paperUrl && (
                  <a
                    href={project.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-btn apple-btn-secondary"
                  >
                    <FileText size={15} />
                    <span>Read Paper</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>

            {/* Problem Statement */}
            <div className="deepdive-section">
              <h3 className="deepdive-section__title">Problem Statement</h3>
              <p className="deepdive-section__text">{deepDive.problemStatement}</p>
            </div>

            {/* Architecture Overview & Visual Diagram */}
            <div className="deepdive-section">
              <h3 className="deepdive-section__title">Architecture &amp; System Flow</h3>
              <p className="deepdive-section__text">{deepDive.architectureOverview}</p>

              <ArchitectureDiagram
                nodes={deepDive.architectureNodes}
                flows={deepDive.architectureFlows}
                title={`${project.title} Pipeline`}
              />
            </div>

            {/* Subsystems Breakdown */}
            <div className="deepdive-section">
              <h3 className="deepdive-section__title">Core Subsystems</h3>
              <div className="deepdive-subsystems-grid">
                {deepDive.subsystems.map((subsystem) => (
                  <div key={subsystem.title} className="deepdive-subsystem-card">
                    <h4 className="deepdive-subsystem-card__title">{subsystem.title}</h4>
                    <p className="deepdive-subsystem-card__desc">{subsystem.description}</p>
                    {subsystem.details && subsystem.details.length > 0 && (
                      <ul className="deepdive-subsystem-card__list">
                        {subsystem.details.map((detail, idx) => (
                          <li key={idx}>{detail}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Key Engineering Decisions */}
            {deepDive.engineeringDecisions && deepDive.engineeringDecisions.length > 0 && (
              <div className="deepdive-section">
                <h3 className="deepdive-section__title">Key Engineering Decisions</h3>
                <div className="deepdive-decisions-grid">
                  {deepDive.engineeringDecisions.map((decision) => (
                    <div key={decision.title} className="deepdive-decision-card">
                      <div className="deepdive-decision-card__header">
                        <Lightbulb size={16} className="deepdive-decision-icon" />
                        <h4 className="deepdive-decision-card__title">{decision.title}</h4>
                      </div>
                      <p className="deepdive-decision-card__rationale">
                        <strong>Rationale:</strong> {decision.rationale}
                      </p>
                      {decision.alternative && (
                        <p className="deepdive-decision-card__alt">
                          <strong>Alternative rejected:</strong> {decision.alternative}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Challenges & Verified Outcomes */}
            <div className="deepdive-dual-grid">
              <div className="deepdive-section">
                <div className="deepdive-section__header-icon">
                  <AlertTriangle size={16} className="deepdive-warning-icon" />
                  <h3 className="deepdive-section__title" style={{ margin: 0 }}>
                    Challenges Overcome
                  </h3>
                </div>
                <ul className="deepdive-bullet-list">
                  {deepDive.challenges.map((challenge, i) => (
                    <li key={i}>{challenge}</li>
                  ))}
                </ul>
              </div>

              <div className="deepdive-section">
                <div className="deepdive-section__header-icon">
                  <CheckCircle2 size={16} className="deepdive-success-icon" />
                  <h3 className="deepdive-section__title" style={{ margin: 0 }}>
                    Verified Outcomes
                  </h3>
                </div>
                <ul className="deepdive-bullet-list">
                  {deepDive.verifiedOutcomes.map((outcome, i) => (
                    <li key={i}>{outcome}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Stack Details */}
            <div className="deepdive-section">
              <h3 className="deepdive-section__title">Technology Stack</h3>
              <div className="deepdive-stack-groups">
                {deepDive.stackDetails.map((group) => (
                  <div key={group.category} className="deepdive-stack-group">
                    <span className="deepdive-stack-group__label">{group.category}</span>
                    <div className="deepdive-stack-group__tags">
                      {group.items.map((item) => (
                        <span key={item} className="apple-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
