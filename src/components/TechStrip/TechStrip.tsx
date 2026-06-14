import { motion } from 'framer-motion'
import { technologies } from '../../data/content'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './TechStrip.css'

export default function TechStrip() {
  return (
    <div className="tech-strip">
      <div className="container">
        <motion.div
          className="tech-strip__inner"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <motion.p className="tech-strip__label" variants={fadeUp}>
            Technologies
          </motion.p>
          <motion.div className="tech-strip__list" variants={fadeUp}>
            {technologies.map((tech) => (
              <span key={tech} className="tech-strip__pill">{tech}</span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
