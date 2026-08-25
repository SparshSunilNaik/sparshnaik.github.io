import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Cpu, Eye, Activity, ShieldCheck, Database, Layers, Play } from 'lucide-react'
import { links } from '../../data/content'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './Hero.css'

interface HeroNode {
  id: string
  label: string
  sublabel: string
  category: string
  icon: typeof Eye
  stat: string
}

const systemNodes: HeroNode[] = [
  { id: 'perception', label: 'RGB Perception', sublabel: 'Monocular stream & anchor tracking', category: 'Perception', icon: Eye, stat: '30 FPS' },
  { id: 'egocontext', label: 'Ego-Context Memory', sublabel: 'Stateful temporal buffer', category: 'Memory', icon: Database, stat: 'Live Buffer' },
  { id: 'reasoning', label: 'VLA Reasoning Core', sublabel: 'Subgoal & trajectory planning', category: 'Inference', icon: Cpu, stat: 'Async Loop' },
  { id: 'fastapi', label: 'FastAPI Gateway', sublabel: 'Edge & cloud communication', category: 'Backend', icon: Layers, stat: 'REST / WS' },
  { id: 'gpu', label: 'GPU Cluster & Scheduler', sublabel: 'K8s metrics-driven scaling', category: 'Compute', icon: Activity, stat: 'CUDA Replicas' },
  { id: 'safety', label: 'Safety Supervisor', sublabel: 'Stale-frame & yaw-scan recovery', category: 'Control', icon: ShieldCheck, stat: 'Zero Collision' },
]

export default function Hero() {
  const [selectedNode, setSelectedNode] = useState<HeroNode | null>(systemNodes[0])

  return (
    <section className="hero-section" id="hero">
      <div className="container">
        <motion.div
          className="hero-header"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.div className="hero-eyebrow" variants={fadeUp}>
            <span className="hero-eyebrow__badge">Computer Science · AI · Systems</span>
            <span className="hero-eyebrow__location">KLE Technological University</span>
          </motion.div>

          {/* Display Headline */}
          <motion.h1 className="hero-headline" variants={fadeUp}>
            I build intelligent systems <br className="hero-headline__br" />
            that move beyond <em className="hero-headline__accent">demos.</em>
          </motion.h1>

          {/* Subheading */}
          <motion.p className="hero-subheading" variants={fadeUp}>
            Computer Science &amp; AI student engineering Vision-Language-Action systems,
            autonomous drone navigation, 5G MEC edge platforms, GPU infrastructure,
            and deterministic AI software.
          </motion.p>

          {/* CTAs */}
          <motion.div className="hero-actions" variants={fadeUp}>
            <a href="#work" className="apple-btn apple-btn-primary">
              <span>Explore my work</span>
              <ArrowDown size={14} />
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn apple-btn-secondary"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} />
            </a>
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn apple-btn-secondary"
            >
              <span>Download Resume</span>
              <ArrowUpRight size={14} />
            </a>
          </motion.div>

          {/* Status Marker */}
          <motion.div className="hero-status" variants={fadeUp}>
            <span className="hero-status__pulse" />
            <span className="hero-status__label">Currently building:</span>
            <span className="hero-status__item">Cobot</span>
            <span className="hero-status__dot">·</span>
            <span className="hero-status__item">Polaris (Autonomous Drone Nav</span>
          </motion.div>
        </motion.div>

        {/* Hero Interactive Engineering Visual */}
        <motion.div
          className="hero-visual"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <div className="hero-visual__header">
            <div className="hero-visual__title-bar">
              <span className="hero-visual__dot hero-visual__dot--red" />
              <span className="hero-visual__dot hero-visual__dot--yellow" />
              <span className="hero-visual__dot hero-visual__dot--green" />
              <span className="hero-visual__title">System Architecture · Perception to Actuation Loop</span>
            </div>
            <div className="hero-visual__live-tag">
              <span className="hero-visual__live-indicator" />
              <span>Interactive Pipeline</span>
            </div>
          </div>

          <div className="hero-visual__canvas">
            {/* Systems Grid */}
            <div className="hero-visual__nodes">
              {systemNodes.map((node) => {
                const IconComponent = node.icon
                const isSelected = selectedNode?.id === node.id
                return (
                  <button
                    key={node.id}
                    className={`hero-node-card ${isSelected ? 'hero-node-card--active' : ''}`}
                    onClick={() => setSelectedNode(node)}
                    type="button"
                  >
                    <div className="hero-node-card__top">
                      <div className="hero-node-card__icon-wrap">
                        <IconComponent size={16} />
                      </div>
                      <span className="hero-node-card__category">{node.category}</span>
                      <span className="hero-node-card__stat">{node.stat}</span>
                    </div>
                    <h3 className="hero-node-card__label">{node.label}</h3>
                    <p className="hero-node-card__sublabel">{node.sublabel}</p>
                  </button>
                )
              })}
            </div>

            {/* Pipeline Data Stream Visual */}
            <div className="hero-pipeline-bar">
              <div className="hero-pipeline-step">
                <Play size={12} className="hero-pipeline-icon" />
                <span>Sensory Feed</span>
              </div>
              <div className="hero-pipeline-connector">
                <span className="hero-pipeline-pulse" />
              </div>
              <div className="hero-pipeline-step">
                <span>Ego Context</span>
              </div>
              <div className="hero-pipeline-connector">
                <span className="hero-pipeline-pulse hero-pipeline-pulse--delay1" />
              </div>
              <div className="hero-pipeline-step">
                <span>VLA Inference</span>
              </div>
              <div className="hero-pipeline-connector">
                <span className="hero-pipeline-pulse hero-pipeline-pulse--delay2" />
              </div>
              <div className="hero-pipeline-step">
                <span>Safety Guard</span>
              </div>
              <div className="hero-pipeline-connector">
                <span className="hero-pipeline-pulse hero-pipeline-pulse--delay3" />
              </div>
              <div className="hero-pipeline-step">
                <span>Motor Actuation</span>
              </div>
            </div>

            {/* Node Inspector Bar */}
            {selectedNode && (
              <div className="hero-visual__inspector">
                <div className="hero-inspector__badge">{selectedNode.category}</div>
                <div className="hero-inspector__content">
                  <strong className="hero-inspector__name">{selectedNode.label}:</strong>{' '}
                  <span className="hero-inspector__desc">{selectedNode.sublabel}</span>
                </div>
                <span className="hero-inspector__metric">Verified Status: {selectedNode.stat}</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
