import { motion } from 'framer-motion'
import { focusAreas } from '../../data/content'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './Focus.css'

export default function Focus() {
  return (
    <section className="focus" id="focus">
      <div className="container">
        <motion.div
          className="focus__header"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-label" variants={fadeUp}>
            Current Focus
          </motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            What I'm working on
          </motion.h2>
          <motion.p className="section-subtitle" variants={fadeUp}>
            Active areas of interest and ongoing engineering work.
          </motion.p>
        </motion.div>

        <motion.div
          className="focus__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {focusAreas.map((area) => (
            <motion.div
              key={area.title}
              className="focus__item"
              variants={fadeUp}
            >
              <h3 className="focus__item-title">{area.title}</h3>
              <p className="focus__item-desc">{area.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
