import { motion } from 'framer-motion'
import { Code2, Cpu, Server, Network, Wrench } from 'lucide-react'
import { techStackCategories } from '../../data/content'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './TechStack.css'

function getCategoryIcon(cat: string) {
  if (cat.includes('Language')) return Code2
  if (cat.includes('AI') || cat.includes('Learning')) return Cpu
  if (cat.includes('Systems') || cat.includes('Infrastructure')) return Server
  if (cat.includes('Backend') || cat.includes('Networking')) return Network
  return Wrench
}

export default function TechStack() {
  return (
    <section className="techstack-section section-padding" id="stack">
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
            05 — Technical Stack
          </motion.span>
          <motion.h2 className="chapter-title" variants={fadeUp}>
            Technologies &amp; Systems Tooling
          </motion.h2>
          <motion.p className="chapter-desc" variants={fadeUp}>
            Languages, frameworks, and infrastructure runtimes used across
            autonomous robotics, deep learning pipelines, and cloud computing.
          </motion.p>
        </motion.div>

        {/* Stack Categories Grid */}
        <div className="techstack-grid">
          {techStackCategories.map((group) => {
            const Icon = getCategoryIcon(group.category)
            return (
              <motion.div
                key={group.category}
                className="techstack-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
              >
                <div className="techstack-card__header">
                  <div className="techstack-card__icon-wrap">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="techstack-card__title">{group.category}</h3>
                    {group.headline && (
                      <p className="techstack-card__headline">{group.headline}</p>
                    )}
                  </div>
                </div>

                <div className="techstack-card__tags">
                  {group.skills.map((skill) => (
                    <span key={skill} className="apple-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
