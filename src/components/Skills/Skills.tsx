import { motion } from 'framer-motion'
import { skillGroups } from '../../data/content'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './Skills.css'

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <motion.div
          className="skills__header"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-label" variants={fadeUp}>
            Capabilities
          </motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            Technical Skills
          </motion.h2>
        </motion.div>

        <motion.div
          className="skills__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {skillGroups.map((group) => (
            <motion.div key={group.label} className="skills__group" variants={fadeUp}>
              <p className="skills__group-label">{group.label}</p>
              <div className="skills__group-pills">
                {group.skills.map((skill) => (
                  <span key={skill} className="skills__pill">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
