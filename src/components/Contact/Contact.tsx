import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowUpRight, Copy, Check, FileText } from 'lucide-react'
import { links } from '../../data/content'
import { GithubIcon, LinkedinIcon } from '../common/Icons'
import { fadeUp, staggerContainer } from '../../utils/animations'
import './Contact.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const rawEmail = 'ssn7406n@gmail.com'

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(rawEmail)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <motion.div
          className="contact-card"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <motion.span className="chapter-number" variants={fadeUp}>
            07 — Get in Touch
          </motion.span>

          <motion.h2 className="contact-headline" variants={fadeUp}>
            Let’s build something interesting.
          </motion.h2>

          <motion.p className="contact-subheading" variants={fadeUp}>
            I’m always open to discussing ambitious engineering systems, applied research,
            open-source projects, and opportunities across autonomous robotics,
            distributed compute, and backend infrastructure.
          </motion.p>

          {/* Primary Action Buttons */}
          <motion.div className="contact-actions" variants={fadeUp}>
            <a href={links.email} className="apple-btn apple-btn-primary">
              <Mail size={16} />
              <span>Send an Email</span>
            </a>

            <button
              type="button"
              className="apple-btn apple-btn-secondary"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? <Check size={16} color="#34C759" /> : <Copy size={16} />}
              <span>{copied ? 'Copied to clipboard!' : rawEmail}</span>
            </button>

            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn apple-btn-secondary"
            >
              <FileText size={16} />
              <span>View Résumé</span>
              <ArrowUpRight size={13} />
            </a>
          </motion.div>

          {/* Social Channels */}
          <motion.div className="contact-socials" variants={fadeUp}>
            <span className="contact-socials__label">Connect on:</span>
            <div className="contact-socials__links">
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
                <ArrowUpRight size={12} />
              </a>
              <span className="contact-social-dot">·</span>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
