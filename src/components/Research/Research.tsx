import { motion } from 'framer-motion'
import { Award, CheckCircle2 } from 'lucide-react'
import { researchItems } from '../../data/content'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './Research.css'

export default function Research() {
  return (
    <section className="research-section section-padding" id="research">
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
            03 — Research &amp; Publications
          </motion.span>
          <motion.h2 className="chapter-title" variants={fadeUp}>
            Applied AI &amp; Systems Research
          </motion.h2>
          <motion.p className="chapter-desc" variants={fadeUp}>
            Investigating multi-agent reinforcement learning, algorithmic game theory,
            and lightweight Vision-Language-Action robot navigation.
          </motion.p>
        </motion.div>

        {/* Research Editorial List */}
        <div className="research-list">
          {researchItems.map((item) => (
            <motion.article
              key={item.id}
              className={`research-card ${item.award ? 'research-card--award' : ''}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              <div className="research-card__top">
                <div className="research-card__meta">
                  <span className="research-card__area">{item.area}</span>
                  <span className="research-card__dot">·</span>
                  <span className="research-card__year">{item.year}</span>
                </div>
                <span className="research-card__status">{item.status}</span>
              </div>

              {item.award && (
                <div className="research-award-banner">
                  <Award size={18} className="research-award-icon" />
                  <span className="research-award-text">{item.award}</span>
                </div>
              )}

              <h3 className="research-card__title">{item.title}</h3>
              {item.subtitle && (
                <p className="research-card__subtitle">{item.subtitle}</p>
              )}

              {item.venue && (
                <p className="research-card__venue">
                  <strong>Proceedings:</strong> {item.venue}
                </p>
              )}

              <div className="research-card__abstract">
                <h4 className="research-card__section-label">Abstract</h4>
                <p>{item.abstract}</p>
              </div>

              {/* Methodology & Contributions */}
              <div className="research-card__details-grid">
                <div className="research-card__subblock">
                  <h4 className="research-card__section-label">Key Methodology</h4>
                  <ul className="research-card__list">
                    {item.methodology.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </div>

                <div className="research-card__subblock">
                  <h4 className="research-card__section-label">Contributions &amp; Impact</h4>
                  <ul className="research-card__list">
                    {item.keyContributions.map((c, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={14} className="research-card__check" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
