import { motion } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import { experiences, education, timeline } from '../../data/content'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './Experience.css'

export default function Experience() {
  return (
    <section className="experience-section section-padding" id="experience">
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
            04 — Experience &amp; Leadership
          </motion.span>
          <motion.h2 className="chapter-title" variants={fadeUp}>
            Industry &amp; Institutional Leadership
          </motion.h2>
          <motion.p className="chapter-desc" variants={fadeUp}>
            Hands-on engineering internships, student organization leadership,
            and campus community building.
          </motion.p>
        </motion.div>

        {/* Experience Cards */}
        <div className="experience-grid">
          {/* Industry Experience & Leadership */}
          <div className="experience-column">
            <h3 className="experience-subheading">
              <Briefcase size={18} className="experience-subheading__icon" />
              <span>Roles &amp; Positions</span>
            </h3>

            <div className="experience-cards-list">
              {experiences.map((exp) => (
                <motion.div
                  key={exp.role}
                  className="experience-card"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                >
                  <div className="experience-card__top">
                    <span className="experience-card__type-tag">
                      {exp.type === 'industry' ? 'Industry' : 'Leadership'}
                    </span>
                    <span className="experience-card__dates">{exp.dates}</span>
                  </div>

                  <h4 className="experience-card__role">{exp.role}</h4>
                  <p className="experience-card__org">{exp.organization}</p>

                  {exp.summary && (
                    <p className="experience-card__summary">{exp.summary}</p>
                  )}

                  <ul className="experience-card__list">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>

                  {exp.technologies && (
                    <div className="experience-card__tech">
                      {exp.technologies.map((t) => (
                        <span key={t} className="apple-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education & Chronological Milestones */}
          <div className="experience-column">
            <h3 className="experience-subheading">
              <GraduationCap size={18} className="experience-subheading__icon" />
              <span>Education &amp; Chronology</span>
            </h3>

            {/* Education Box */}
            <div className="education-list">
              {education.map((edu) => (
                <div key={edu.institution} className="education-card">
                  <div className="education-card__top">
                    <span className="education-card__grade">{edu.grade}</span>
                    <span className="education-card__dates">{edu.dates}</span>
                  </div>
                  <h4 className="education-card__degree">{edu.degree}</h4>
                  <p className="education-card__inst">{edu.institution}</p>
                </div>
              ))}
            </div>

            {/* Chronological Timeline */}
            <div className="timeline-container">
              <h4 className="timeline-heading">Key Milestones</h4>
              <div className="timeline-track">
                {timeline.map((entry) => (
                  <div key={entry.year} className="timeline-entry">
                    <div className="timeline-entry__year">{entry.year}</div>
                    <div className="timeline-entry__content">
                      <p className="timeline-entry__milestone">{entry.milestone}</p>
                      <ul className="timeline-entry__details">
                        {entry.details.map((d, idx) => (
                          <li key={idx}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
