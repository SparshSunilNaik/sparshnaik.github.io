import { motion } from 'framer-motion'
import { quickMetrics } from '../../data/content'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './Metrics.css'

export default function Metrics() {
  return (
    <section className="metrics-section" aria-label="Credibility and Core Metrics">
      <div className="container">
        <motion.div
          className="metrics-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {quickMetrics.map((item, idx) => (
            <motion.div key={item.label} className="metric-card" variants={fadeUp}>
              <span className="metric-card__num-tag">0{idx + 1}</span>
              <div className="metric-card__value">{item.value}</div>
              <div className="metric-card__label">{item.label}</div>
              <div className="metric-card__sublabel">{item.sublabel}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
