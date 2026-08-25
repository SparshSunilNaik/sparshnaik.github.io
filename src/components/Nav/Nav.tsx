import { useState, useEffect } from 'react'
import { ArrowUpRight, Menu, X, FileText } from 'lucide-react'
import { links } from '../../data/content'
import { GithubIcon, LinkedinIcon } from '../common/Icons'
import './Nav.css'

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Research', href: '#research' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleMobileNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`apple-nav ${scrolled ? 'apple-nav--scrolled' : ''}`}>
      <div className="apple-nav__inner">
        <a
          href="#"
          className="apple-nav__brand"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <span className="apple-nav__name">Sparsh Naik</span>
          <span className="apple-nav__title">AI &amp; Systems</span>
        </a>

        <nav className="apple-nav__links" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="apple-nav__link"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              <span className="apple-nav__link-text">{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="apple-nav__actions">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-nav__icon-btn"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-nav__icon-btn"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href={links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-nav__cta-btn"
          >
            <span>Resume</span>
            <ArrowUpRight size={13} className="apple-nav__cta-arrow" />
          </a>

          <button
            className="apple-nav__hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`apple-nav__drawer ${mobileOpen ? 'apple-nav__drawer--open' : ''}`}>
        <div className="apple-nav__drawer-content">
          <div className="apple-nav__drawer-links">
            {navLinks.map((link) => (
              <button
                key={link.href}
                className="apple-nav__drawer-link"
                onClick={() => handleMobileNavClick(link.href)}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="apple-nav__drawer-footer">
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn apple-btn-primary"
              style={{ width: '100%', marginBottom: 12 }}
            >
              <FileText size={15} />
              <span>View Résumé</span>
            </a>
            <div className="apple-nav__drawer-socials">
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-btn apple-btn-secondary"
                style={{ flex: 1 }}
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-btn apple-btn-secondary"
                style={{ flex: 1 }}
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
