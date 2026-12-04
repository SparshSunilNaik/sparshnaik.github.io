import { useEffect, useState } from 'react'
import { links, profile } from '../data/content'
import { Close, Menu } from './Icons'
import { PullCord } from './PullCord'

const items = [
  { href: '#work', label: 'Work' },
  { href: '#research', label: 'Research' },
  { href: '#now', label: 'Now' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    // watch every section, so the highlight clears in ones the nav doesn't list
    document.querySelectorAll('#top, main section').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="nav-bar">
          <a href="#top" className="nav-mark" onClick={() => setOpen(false)}>
            <span className="nav-key" aria-hidden="true">
              S
            </span>
            {profile.name}
          </a>
          <nav className="nav-links" aria-label="Sections">
            {items.map((i) => (
              <a key={i.href} href={i.href} className={active === i.href.slice(1) ? 'is-active' : ''}>
                {i.label}
              </a>
            ))}
          </nav>
          <a className="btn btn-small nav-cta" href={links.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-sheet"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
        <PullCord />
      </header>

      <div id="nav-sheet" className="nav-sheet" hidden={!open}>
        <nav aria-label="Sections">
          {items.map((i) => (
            <a key={i.href} href={i.href} onClick={() => setOpen(false)}>
              {i.label}
            </a>
          ))}
        </nav>
        <div className="nav-sheet-foot">
          <a href={links.resume} target="_blank" rel="noreferrer" className="btn">
            Open résumé
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" className="btn btn-soft">
            GitHub
          </a>
        </div>
      </div>
    </>
  )
}
