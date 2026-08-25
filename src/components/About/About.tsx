import { motion } from 'framer-motion'
import { Terminal, Lightbulb, Compass, Cpu } from 'lucide-react'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './About.css'

const coreValues = [
  {
    icon: Terminal,
    title: 'Systems Over Slides',
    description: 'I believe algorithms only prove their worth when they survive the edge cases of real execution environments.',
  },
  {
    icon: Cpu,
    title: 'End-to-End Ownership',
    description: 'From mathematical formulation to Linux kernel networking and hardware actuators, I care about the complete loop.',
  },
  {
    icon: Lightbulb,
    title: 'Built, Broken, Rebuilt',
    description: 'Autonomous systems fail frequently before they succeed. Fast debugging cycles and systematic root-cause analysis define my workflow.',
  },
  {
    icon: Compass,
    title: 'Reproducible Science',
    description: 'Translating conference papers into rigorously benchmarked, deployable codebases with zero hand-wavy assumptions.',
  },
]

export default function About() {
  return (
    <section className="about-section section-padding" id="about">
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
            06 — About &amp; Philosophy
          </motion.span>
          <motion.h2 className="chapter-title" variants={fadeUp}>
            Engineering from First Principles
          </motion.h2>
        </motion.div>

        <div className="about-layout">
          {/* Narrative Column */}
          <motion.div
            className="about-narrative"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            <p className="about-lead">
              I’m Sparsh, a Computer Science &amp; AI student at KLE Technological University interested
              in building software where artificial intelligence meets real systems — autonomous robots,
              vision-language models, distributed GPU clusters, and high-throughput backend infrastructure.
            </p>
            <p className="about-body">
              My engineering philosophy revolves around taking ideas beyond research notebooks and turning them into
              deployable, fault-tolerant platforms. Whether engineering stateful ego-context memory for
              consumer drone navigation, designing QoS-aware 5G Standalone network slicing, or building deterministic
              assessment engines with 70+ automated tests, I focus on software that behaves reliably under real-world pressure.
            </p>
            <p className="about-body">
              Outside of building, I serve as President of the Data Science Club and core team member of the AWS Student Builder
              Club at KLE Tech, leading hands-on technical workshops and mentoring peers in systems design and applied AI.
            </p>

            <div className="about-quote-box">
              <span className="about-quote-mark">“</span>
              <p className="about-quote-text">
                The hardest part of AI is rarely the matrix multiplications — it's the state management,
                failure boundaries, and distributed systems around them.
              </p>
            </div>
          </motion.div>

          {/* Core Values / Principles Grid */}
          <motion.div
            className="about-principles-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            {coreValues.map((val) => {
              const Icon = val.icon
              return (
                <motion.div key={val.title} className="about-principle-card" variants={fadeUp}>
                  <div className="about-principle-card__icon-wrap">
                    <Icon size={18} />
                  </div>
                  <h3 className="about-principle-card__title">{val.title}</h3>
                  <p className="about-principle-card__desc">{val.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
