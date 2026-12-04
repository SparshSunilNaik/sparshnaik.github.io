import { useEffect, useRef, useState } from 'react'
import { flagships } from '../data/content'
import type { Flagship } from '../data/content'
import { ArrowUpRight, Close } from './Icons'
import { ProjectArt } from './ProjectArt'

/**
 * Selected work as reels. On wide screens the section pins and the reels
 * slide sideways as you scroll down; on small screens they swipe. Each reel
 * opens its full case file in a dialog.
 */
export function Work() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [file, setFile] = useState<Flagship | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  // Pinned horizontal scroll, driven by vertical scroll position.
  useEffect(() => {
    const sec = section.current
    const tr = track.current
    if (!sec || !tr) return
    const mq = window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)')
    let raf = 0
    const update = () => {
      raf = 0
      if (!mq.matches) {
        tr.style.transform = ''
        return
      }
      const r = sec.getBoundingClientRect()
      const span = sec.offsetHeight - window.innerHeight
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, span)))
      const max = tr.scrollWidth - tr.parentElement!.clientWidth
      tr.style.transform = `translate3d(${-p * max}px, 0, 0)`
      sec.style.setProperty('--progress', String(p))
      setActive(Math.min(flagships.length - 1, Math.round(p * (flagships.length - 1))))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    mq.addEventListener('change', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      mq.removeEventListener('change', onScroll)
    }
  }, [])

  // Small screens: track which reel is in view while swiping.
  const onSwipe = () => {
    const tr = track.current?.parentElement
    if (!tr || window.matchMedia('(min-width: 900px)').matches) return
    const w = tr.scrollWidth / flagships.length
    setActive(Math.min(flagships.length - 1, Math.round(tr.scrollLeft / w)))
  }

  const open = (p: Flagship) => {
    setFile(p)
    requestAnimationFrame(() => dialog.current?.showModal())
  }

  return (
    <section id="work" ref={section} className="reels" aria-labelledby="work-title">
      <div className="reels-pin">
        <div className="reels-head">
          <h2 id="work-title" className="h-section">
            Selected work
          </h2>
          <p className="section-lede">Four systems, from a robot’s camera to the GPUs and networks underneath.</p>
          <p className="note note-reels" aria-hidden="true">
            <span className="only-wide">keep scrolling, the reels roll sideways</span>
            <span className="only-narrow">swipe, the reels roll sideways</span>
          </p>
        </div>

        <div className="reels-window" onScroll={onSwipe}>
          <div className="reels-track" ref={track}>
            {flagships.map((p, i) => (
              <article key={p.id} className="reel" aria-label={p.title}>
                <div className="reel-art">
                  <ProjectArt id={p.id} />
                  <span className="reel-count tnum" aria-hidden="true">
                    Reel {i + 1} of {flagships.length}
                  </span>
                </div>
                <div className="reel-copy">
                  <p className="reel-kind">
                    {p.kind}, {p.year}
                  </p>
                  <h3 className="reel-title">{p.title}</h3>
                  <p className="reel-line">{p.line}</p>
                  <p className="reel-metric">
                    <span className="tnum">{p.metric.value}</span>
                    {p.metric.label}
                  </p>
                  <button className="btn" onClick={() => open(p)}>
                    Open the case file
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="reels-progress" aria-hidden="true">
          {flagships.map((p, i) => (
            <span key={p.id} className={i === active ? 'is-on' : ''}>
              {p.title}
            </span>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="casefile"
        aria-labelledby="casefile-title"
        onClose={() => setFile(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        {file && <CaseFile p={file} onClose={() => dialog.current?.close()} />}
      </dialog>
    </section>
  )
}

function CaseFile({ p, onClose }: { p: Flagship; onClose: () => void }) {
  return (
    <div className="cf">
      <header className="cf-head">
        <div>
          <p className="reel-kind">
            {p.kind}, {p.year}
          </p>
          <h3 id="casefile-title" className="cf-title">
            {p.title}
          </h3>
        </div>
        <button className="cf-close" onClick={onClose} aria-label="Close case file">
          <Close />
        </button>
      </header>

      <p className="cf-problem">{p.problem}</p>

      <ol className="flow" aria-label="How it works">
        {p.flow.map((n, i) => (
          <li key={n.label} className="flow-node">
            <span className="flow-step tnum">{i + 1}</span>
            <span className="flow-label">{n.label}</span>
            <span className="flow-note">{n.note}</span>
          </li>
        ))}
      </ol>

      <div className="flag-grid">
        <div className="flag-parts">
          {p.parts.map((s) => (
            <div key={s.title} className="part">
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
        <div className="flag-side">
          <h4 className="side-h">Decisions</h4>
          {p.decisions.map((d) => (
            <div key={d.chose} className="decision">
              <p className="decision-pick">{d.chose}</p>
              <p className="decision-over">
                instead of <s>{d.over.charAt(0).toLowerCase() + d.over.slice(1)}</s>
              </p>
              <p className="decision-why">{d.why}</p>
            </div>
          ))}
          <h4 className="side-h">Results</h4>
          <ul className="outcomes">
            {p.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="flag-foot">
        <ul className="chips" aria-label="Built with">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {p.link && (
          <a className="text-link" href={p.link.href} target="_blank" rel="noreferrer">
            {p.link.label}
            <ArrowUpRight width={16} height={16} />
          </a>
        )}
      </footer>
    </div>
  )
}
