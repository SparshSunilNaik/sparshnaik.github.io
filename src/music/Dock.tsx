import { useEffect, useRef, useState } from 'react'
import { useMusic, fmt } from './MusicProvider'
import { MiniBars } from './Visualizers'
import { Next, Pause, Play, Prev, Volume } from '../components/Icons'

/**
 * The site's only music UI: a small player in the bottom-right corner.
 * Tap the title to open a tray with the track list, seek bar and volume.
 */
export function Dock() {
  const m = useMusic()
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  // Slide in shortly after load so it doesn't compete with the hero entrance
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1400)
    return () => clearTimeout(t)
  }, [])

  // Close the tray on outside click or Escape
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (m.loaded && m.tracks.length === 0) return null

  const current = m.tracks[m.index]
  const progress = m.duration ? (m.time / m.duration) * 100 : 0

  return (
    <div ref={root} className={`dock ${ready ? 'is-shown' : ''} ${open ? 'is-open' : ''}`} aria-label="Music player" role="region">
      <div id="dock-tray" className="dock-tray" hidden={!open}>
        <div className="dock-seek">
          <span className="tnum">{fmt(m.time)}</span>
          <input
            type="range"
            min={0}
            max={m.duration || 0}
            step={0.1}
            value={Math.min(m.time, m.duration || 0)}
            onChange={(e) => m.seek(Number(e.target.value))}
            aria-label="Seek"
            style={{ ['--p' as string]: `${progress}%` }}
          />
          <span className="tnum">{fmt(m.duration)}</span>
        </div>
        <div className="dock-row">
          <button className="icon-btn" onClick={m.prev} aria-label="Previous track">
            <Prev width={18} height={18} />
          </button>
          <button className="icon-btn" onClick={m.next} aria-label="Next track">
            <Next width={18} height={18} />
          </button>
          <label className="dock-volume">
            <Volume width={18} height={18} />
            <span className="sr-only">Volume</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={m.volume}
              onChange={(e) => m.setVolume(Number(e.target.value))}
              style={{ ['--p' as string]: `${m.volume * 100}%` }}
            />
          </label>
        </div>
        {m.error && (
          <p className="dock-error" role="alert">
            {m.error}
          </p>
        )}
        <ol className="tracklist">
          {m.tracks.map((t, i) => (
            <li key={t.src}>
              <button
                className={i === m.index ? 'track is-current' : 'track'}
                onClick={() => (i === m.index ? m.toggle() : m.play(i))}
                aria-current={i === m.index ? 'true' : undefined}
              >
                <span className="track-i tnum">{i + 1}</span>
                <span className="track-text">
                  <span className="track-t">{t.title}</span>
                  {t.artist && <span className="track-a">{t.artist}</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="dock-bar">
        <button className="dock-play" onClick={m.toggle} aria-label={m.playing ? 'Pause' : 'Play'} disabled={!current}>
          {m.playing ? <Pause width={18} height={18} /> : <Play width={18} height={18} />}
        </button>
        <button
          className="dock-info"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="dock-tray"
          aria-label={`${current?.title ?? 'Music'} — ${open ? 'hide' : 'show'} track list`}
        >
          <MiniBars />
          <span className="dock-text">
            <span className="dock-title">{current?.title ?? 'Loading…'}</span>
            {current?.artist && <span className="dock-artist">{current.artist}</span>}
          </span>
        </button>
        <span className="dock-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      </div>
    </div>
  )
}
