import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { journey, links, papers, sideProjects, stack } from '../data/content'
import { ArrowUpRight, GitHub, LinkedIn } from './Icons'

/* ---------------------------------------------------------------
   Laurels: the festival wreath you see on film posters
   --------------------------------------------------------------- */
function Branch({ flip }: { flip?: boolean }) {
  // leaves in pairs along an arc rising from the bottom centre up the left side
  const leaves: { x: number; y: number; rot: number; s: number }[] = []
  for (let i = 0; i < 8; i++) {
    const t = 0.45 + i * 0.29
    const x = 60 - Math.sin(t) * 46
    const y = 66 + Math.cos(t) * 50
    const tan = (Math.atan2(-Math.sin(t) * 50, -Math.cos(t) * 46) * 180) / Math.PI
    const s = 1 - i * 0.05
    const nx = Math.cos(t) * 5
    const ny = Math.sin(t) * 5
    leaves.push({ x: x - nx, y: y - ny * 0.4, rot: tan - 28, s })
    leaves.push({ x: x + nx, y: y + ny * 0.4, rot: tan + 28, s })
  }
  return (
    <g transform={flip ? 'translate(120 0) scale(-1 1)' : undefined}>
      <path d="M57 117 C 22 104, 8 62, 30 22" className="laurel-stem" />
      {leaves.map((l, i) => (
        <ellipse key={i} cx={l.x} cy={l.y} rx={8.5 * l.s} ry={3.6 * l.s} transform={`rotate(${l.rot} ${l.x} ${l.y})`} />
      ))}
    </g>
  )
}

function Laurel({ top, big, bottom }: { top: string; big: string; bottom: string }) {
  return (
    <div className="laurel">
      <svg viewBox="0 0 120 124" className="laurel-svg" aria-hidden="true">
        <Branch />
        <Branch flip />
      </svg>
      <p className="laurel-text">
        <span className="laurel-top">{top}</span>
        <span className={big.length <= 3 ? "laurel-big is-num" : "laurel-big"}>{big}</span>
        <span className="laurel-bottom">{bottom}</span>
      </p>
    </div>
  )
}

export function Research() {
  return (
    <section id="research" className="section" aria-labelledby="research-title">
      <div className="section-head">
        <h2 id="research-title" className="h-section">
          Research
        </h2>
        <p className="section-lede">Work that held up under review, and one still in the edit.</p>
      </div>
      <div className="laurels">
        <Laurel top="Winner" big="Best paper" bottom="COMSIA 2026" />
        <Laurel top="Global rank" big="17" bottom="WiDS Datathon 2025" />
        <Laurel top="In the edit" big="VLA paper" bottom="Manuscript, 2026" />
      </div>
      <div className="synopses">
        {papers.map((p) => (
          <article key={p.title} className="synopsis">
            <p className="synopsis-venue">
              {p.venue}, <em>{p.status.toLowerCase()}</em>
            </p>
            <h3 className="synopsis-title">{p.title}</h3>
            <p className="synopsis-sum">{p.summary}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------
   Short films: side projects as cinema tickets
   --------------------------------------------------------------- */
export function MoreProjects() {
  const areas = useMemo(() => ['All', ...Array.from(new Set(sideProjects.map((p) => p.area)))], [])
  const [area, setArea] = useState('All')
  const shown = area === 'All' ? sideProjects : sideProjects.filter((p) => p.area === area)

  return (
    <section className="section" aria-labelledby="more-title">
      <div className="section-head">
        <h2 id="more-title" className="h-section">
          Short films
        </h2>
        <p className="section-lede">Smaller systems, experiments and things I made for myself.</p>
      </div>
      <div className="filters" role="group" aria-label="Filter projects">
        {areas.map((a) => (
          <button key={a} className={a === area ? 'filter is-on' : 'filter'} aria-pressed={a === area} onClick={() => setArea(a)}>
            {a}
          </button>
        ))}
      </div>
      <ul className="tickets">
        {shown.map((p) => {
          const body: ReactNode = (
            <>
              <span className="ticket-main">
                <span className="ticket-area">{p.area}</span>
                <span className="ticket-title">
                  {p.title}
                  {p.href && <ArrowUpRight width={18} height={18} />}
                </span>
                <span className="ticket-line">{p.line}</span>
                <span className="ticket-stack">{p.stack.join(', ')}</span>
              </span>
              <span className="ticket-stub" aria-hidden={!p.status || undefined}>
                <span className="ticket-year tnum">{p.year}</span>
                <span className="ticket-admit">{p.status ?? 'Admit one'}</span>
              </span>
            </>
          )
          return (
            <li key={p.title}>
              {p.href ? (
                <a className="ticket is-link" href={p.href} target="_blank" rel="noreferrer">
                  {body}
                </a>
              ) : (
                <div className="ticket">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* ---------------------------------------------------------------
   End credits: journey and toolkit
   --------------------------------------------------------------- */
export function Credits() {
  return (
    <section id="journey" className="section credits-roll" aria-labelledby="journey-title">
      <h2 id="journey-title" className="h-section credits-h">
        Credits
      </h2>
      <p className="section-lede credits-lede">Roles, study and the tools that came along.</p>

      <h3 className="credits-group">The journey</h3>
      <dl className="credit-list">
        {journey.map((j) => (
          <div key={j.what + j.where} className={j.current ? 'credit is-now' : 'credit'}>
            <dt>
              {j.what}
              <span className="credit-when tnum">{j.when}</span>
            </dt>
            <dd>
              {j.where}
              {j.detail && <span className="credit-detail">{j.detail}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="credits-group">Equipment</h3>
      <dl className="credit-list">
        {stack.map((g) => (
          <div key={g.group} className="credit">
            <dt>{g.group}</dt>
            <dd className="credit-items">
              {g.items.map((i) => (
                <span key={i}>{i}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/* ---------------------------------------------------------------
   Fin.
   --------------------------------------------------------------- */
export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${links.email}`
    }
  }
  return (
    <section id="contact" className="section fin" aria-labelledby="contact-title">
      <p className="fin-word" aria-hidden="true">
        Fin.
      </p>
      <h2 id="contact-title" className="fin-h">
        Got a sequel in mind?
      </h2>
      <p className="fin-lede">Internships, research collaborations, or a system you want a second pair of eyes on. Write to me.</p>
      <div className="contact-mail">
        <a href={`mailto:${links.email}`} className="mail-link">
          {links.email}
        </a>
        <button className="btn btn-soft btn-small" onClick={copy}>
          {copied ? 'Copied' : 'Copy email'}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? 'Email address copied' : ''}
        </span>
      </div>
      <div className="contact-links">
        <a href={links.github} target="_blank" rel="noreferrer">
          <GitHub /> GitHub
        </a>
        <a href={links.linkedin} target="_blank" rel="noreferrer">
          <LinkedIn /> LinkedIn
        </a>
        <a href={links.resume} target="_blank" rel="noreferrer">
          <ArrowUpRight /> Résumé
        </a>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <p>No robots were harmed in the making of this website.</p>
      <p>© {new Date().getFullYear()} Sparsh Naik</p>
      <a href="#top">Back to the opening</a>
    </footer>
  )
}
