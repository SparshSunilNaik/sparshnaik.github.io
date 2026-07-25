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
            I'm a Computer Science and Engineering student specialising in
            Artificial Intelligence at KLE Technological University (CGPA 9.00 / 10),
            building systems that span autonomous robotics, machine learning, cloud
            infrastructure, and applied research.
          </motion.p>
          <motion.p className="about__text" variants={fadeUp}>
            My work includes a vision-language-action platform for autonomous
            navigation, an RGB-only drone navigation system (Polaris), a QoS-aware
            5G slicing platform with Kubernetes and Open5GS, and reinforcement-learning
            research that earned a Best Paper Award at COMSIA 2026.
          </motion.p>
          <motion.p className="about__text" variants={fadeUp}>
            I gravitate toward problems that sit at the intersection of research and
            deployment — where a technically sound idea needs to survive real hardware,
            real networks, and real uncertainty.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
