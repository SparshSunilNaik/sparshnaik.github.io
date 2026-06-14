import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './About.css'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <motion.div
          className="about__inner"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="about__label" variants={fadeUp}>
            About
          </motion.p>
          <motion.p className="about__text" variants={fadeUp}>
            I am a CS(AI) student interested in building intelligent systems
            that move from research concepts to deployable infrastructure.
          </motion.p>
          <motion.p className="about__text" variants={fadeUp}>
            My work spans navigation systems, GraphRAG applications,
            reinforcement learning, distributed systems, cloud technologies,
            and AI deployment.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
