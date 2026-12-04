import { sideProjects } from '../data/content'

const frames = [
  { big: 'Best paper', small: 'COMSIA 2026' },
  { big: '#17', small: 'global rank, WiDS Datathon 2025' },
  { big: '−40%', small: 'tail latency, 5G slicing' },
  { big: '−70%', small: 'packet loss, 5G slicing' },
  { big: '70+', small: 'backend tests behind Cobot' },
  { big: '1', small: 'camera is all EgoNav needs' },
  { big: '9.00', small: 'CGPA at KLE Tech' },
  { big: String(sideProjects.length + 4), small: 'things built since 2024' },
]

/** A strip of film sliding past, one number per frame. */
export function FilmStrip() {
  const reel = (hidden: boolean) => (
    <ul className="strip-reel" aria-hidden={hidden || undefined}>
      {frames.map((f) => (
        <li key={f.small} className="strip-frame">
          <span className="strip-big">{f.big}</span>
          <span className="strip-small">{f.small}</span>
        </li>
      ))}
    </ul>
  )
  return (
    <section className="strip" aria-label="Highlights">
      <div className="strip-track">
        {reel(false)}
        {reel(true)}
      </div>
    </section>
  )
}
