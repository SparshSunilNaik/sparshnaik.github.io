import { ArrowUp } from 'lucide-react'
import { links } from '../../data/content'
import './Footer.css'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="apple-footer">
      <div className="container">
        <div className="apple-footer__inner">
          <div className="apple-footer__brand">
            <span className="apple-footer__name">Sparsh Naik</span>
            <span className="apple-footer__tagline">
              Designed &amp; engineered, not templated.
            </span>
          </div>

          <div className="apple-footer__links">
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="apple-footer__link">
              GitHub
            </a>
            <span className="apple-footer__dot">·</span>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="apple-footer__link">
              LinkedIn
            </a>
            <span className="apple-footer__dot">·</span>
            <a href={links.email} className="apple-footer__link">
              Email
            </a>
            <span className="apple-footer__dot">·</span>
            <a href={links.resume} target="_blank" rel="noopener noreferrer" className="apple-footer__link">
              Résumé
            </a>
          </div>

          <button
            type="button"
            className="apple-footer__backtotop"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
