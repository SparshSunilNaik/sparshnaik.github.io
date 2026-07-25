import { motion } from 'framer-motion'
import { experience, achievements, education } from '../../data/content'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './Experience.css'

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <motion.div
          className="experience__header"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-label" variants={fadeUp}>
            Background
          </motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            Education, Leadership &amp; Achievements
          </motion.h2>
        </motion.div>

        <div className="experience__columns">
          {/* Education */}
          <motion.div
            className="experience__col"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            <motion.p className="experience__col-label" variants={fadeUp}>
              Education
            </motion.p>
            {education.map((edu) => (
              <motion.div key={edu.institution} className="experience__entry" variants={fadeUp}>
                <div className="experience__entry-header">
                  <p className="experience__role">{edu.degree}</p>
                  <span className="experience__dates">{edu.dates}</span>
                </div>
                <p className="experience__org">{edu.institution}</p>
                <p className="experience__grade">{edu.grade}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Leadership & Activities */}
          <motion.div
            className="experience__col"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            <motion.p className="experience__col-label" variants={fadeUp}>
              Leadership &amp; Activities
            </motion.p>
            {experience.map((exp) => (
              <motion.div key={`${exp.role}-${exp.organization}`} className="experience__entry" variants={fadeUp}>
                <div className="experience__entry-header">
                  <p className="experience__role">{exp.role}</p>
                  <span className="experience__dates">{exp.dates}</span>
                </div>
                <p className="experience__org">{exp.organization}</p>
                <ul className="experience__bullets">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i} className="experience__bullet">{r}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          className="experience__achievements"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <motion.p className="experience__col-label" variants={fadeUp}>
            Achievements
          </motion.p>
          <motion.div className="experience__achievement-list" variants={staggerContainer}>
            {achievements.map((a, i) => (
              <motion.div key={i} className="experience__achievement" variants={fadeUp}>
                <span className="experience__achievement-bullet">—</span>
                <p className="experience__achievement-text">{a.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
