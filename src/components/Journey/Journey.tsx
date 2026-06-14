import { motion } from 'framer-motion'
import { timeline } from '../../data/content'
import { fadeUp, staggerContainerSlow } from '../../utils/animations'
import './Journey.css'

export default function Journey() {
  return (
    <section className="journey" id="journey">
      <div className="container">
        <motion.div
          className="journey__header"
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-label" variants={fadeUp}>
            Journey
          </motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            Timeline
          </motion.h2>
          <motion.p className="section-subtitle" variants={fadeUp}>
            Key milestones in my engineering path.
          </motion.p>
        </motion.div>

        <motion.div
          className="journey__timeline"
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {timeline.map((entry) => (
            <motion.div
              key={entry.year}
              className="journey__entry"
              variants={fadeUp}
            >
              <p className="journey__year">{entry.year}</p>
              <p className="journey__milestone">{entry.milestone}</p>
              <div className="journey__details">
                {entry.details.map((detail, i) => (
                  <p key={i} className="journey__detail">{detail}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
