import { useEffect, useRef } from 'react'
import type { PointerEvent as RPointerEvent, KeyboardEvent as RKeyboardEvent } from 'react'
import { useTheme } from '../hooks/useTheme'

/** How far (px) the lantern must be pulled from rest before letting go switches the theme. */
const TRIGGER = 30
/** How far the cord can stretch past its length while held. */
const STRETCH = 70

// Rope physics, per second: gravity, how springy the cord is, and air drag.
const GRAVITY = 1800
const SPRING = 900
const DRAG = 2.2
/** How much the cord stretches under the lantern's own weight at rest. */
const SAG = GRAVITY / SPRING

let audioCtx: AudioContext | null = null
/** A short, quiet mechanical click, synthesised on the spot. */
function click(pitch: number) {
  try {
    audioCtx ??= new AudioContext()
    const ctx = audioCtx
    const t = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(pitch, t)
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.5, t + 0.05)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.09, t + 0.004)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.08)
  } catch {
    /* sound is a nicety */
  }
}

/**
 * A lantern on a cord hanging from the top edge. Grab it and drag it in any
 * direction; let go and it swings back on a springy rope (fling it and it can
 * loop right round). A real tug, or a click, or Enter, switches the theme.
 */
export function PullCord() {
  const { theme, toggle } = useTheme()
  const root = useRef<HTMLDivElement>(null)
  const knob = useRef<HTMLButtonElement>(null)
  const themeRef = useRef(theme)
  themeRef.current = theme

  // The lantern's position relative to the anchor, its velocity, and the drag state.
  const s = useRef({
    rest: 54 - SAG,
    x: 0,
    y: 54,
    vx: 0,
    vy: 0,
    raf: 0,
    last: 0,
    drag: null as null | { id: number; ox: number; oy: number; far: number; moved: boolean },
    trail: [] as { x: number; y: number; t: number }[],
  })

  const paint = () => {
    const st = s.current
    const el = root.current
    if (!el) return
    const len = Math.hypot(st.x, st.y)
    // rotate(θ) turns a downward-hanging arm clockwise, which moves its end left
    const ang = (Math.atan2(-st.x, st.y) * 180) / Math.PI
    el.style.setProperty('--len', `${len.toFixed(1)}px`)
    el.style.setProperty('--ang', `${ang.toFixed(2)}deg`)
  }

  const anchor = () => {
    const r = root.current!.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top }
  }

  const fire = () => {
    const r = knob.current?.getBoundingClientRect()
    click(themeRef.current === 'dark' ? 1800 : 1300)
    toggle(r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined)
  }

  // Swing back to rest after letting go: a stiff spring along the cord plus
  // gravity makes a pendulum; small substeps keep the stiff spring stable.
  const step = (now: number) => {
    const st = s.current
    const dt = Math.min(0.034, (now - st.last) / 1000)
    st.last = now
    const n = 4
    const h = dt / n
    for (let i = 0; i < n; i++) {
      const len = Math.hypot(st.x, st.y) || 1
      const f = -SPRING * (len - st.rest)
      const ax = (f * st.x) / len - DRAG * st.vx
      const ay = (f * st.y) / len - DRAG * st.vy + GRAVITY
      st.vx += ax * h
      st.vy += ay * h
      st.x += st.vx * h
      st.y += st.vy * h
    }
    paint()
    const len = Math.hypot(st.x, st.y)
    if (Math.hypot(st.vx, st.vy) < 8 && Math.abs(st.x) < 0.6 && Math.abs(len - st.rest - SAG) < 1.5) {
      st.raf = 0
      return
    }
    st.raf = requestAnimationFrame(step)
  }

  const release = (vx: number, vy: number) => {
    const st = s.current
    st.vx = vx
    st.vy = vy
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      st.x = 0
      st.y = st.rest + SAG
      paint()
      return
    }
    cancelAnimationFrame(st.raf)
    st.last = performance.now()
    st.raf = requestAnimationFrame(step)
  }

  useEffect(() => {
    const st = s.current
    const str = root.current?.querySelector<HTMLElement>('.cord-string')
    // rest length includes any safe-area inset at the top of the screen
    if (str) {
      const inset = parseFloat(getComputedStyle(root.current!).getPropertyValue('--inset')) || 0
      st.rest = 54 + inset - SAG
    }
    st.x = 0
    st.y = st.rest + SAG
    paint()
    return () => cancelAnimationFrame(st.raf)
  }, [])

  const onDown = (e: RPointerEvent<HTMLButtonElement>) => {
    const st = s.current
    cancelAnimationFrame(st.raf)
    st.raf = 0
    const a = anchor()
    st.drag = { id: e.pointerId, ox: e.clientX - a.x - st.x, oy: e.clientY - a.y - st.y, far: 0, moved: false }
    st.trail = [{ x: st.x, y: st.y, t: performance.now() }]
    root.current?.classList.add('is-dragging')
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onMove = (e: RPointerEvent<HTMLButtonElement>) => {
    const st = s.current
    const d = st.drag
    if (!d || d.id !== e.pointerId) return
    const a = anchor()
    let x = e.clientX - a.x - d.ox
    let y = e.clientY - a.y - d.oy
    // the cord stretches a little, then resists
    const len = Math.hypot(x, y) || 1
    const max = st.rest + SAG + STRETCH
    if (len > max) {
      const k = (max + (len - max) * 0.15) / len
      x *= k
      y *= k
    }
    st.x = x
    st.y = y
    const far = Math.hypot(x, y - st.rest - SAG)
    if (far > 4) d.moved = true
    d.far = Math.max(d.far, far)
    const now = performance.now()
    st.trail.push({ x, y, t: now })
    while (st.trail.length > 2 && now - st.trail[0].t > 80) st.trail.shift()
    paint()
  }

  const onUp = (e: RPointerEvent<HTMLButtonElement>) => {
    const st = s.current
    const d = st.drag
    if (!d || d.id !== e.pointerId) return
    st.drag = null
    root.current?.classList.remove('is-dragging')
    // fling with the speed the pointer was moving at
    const a = st.trail[0]
    const b = st.trail[st.trail.length - 1]
    const dt = Math.max(16, b.t - a.t) / 1000
    const cap = 2600
    const vx = Math.max(-cap, Math.min(cap, (b.x - a.x) / dt))
    const vy = Math.max(-cap, Math.min(cap, (b.y - a.y) / dt))
    release(vx, vy)
    if (!d.moved || d.far > TRIGGER) fire()
  }

  const onCancel = () => {
    const st = s.current
    st.drag = null
    root.current?.classList.remove('is-dragging')
    release(0, 0)
  }

  // Keyboard: a little tug, then switch
  const onKey = (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    const st = s.current
    st.x = 0
    st.y = st.rest + SAG + 40
    paint()
    release(0, 0)
    fire()
  }

  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <div className="cord" ref={root}>
      <div className="cord-arm">
        <span className="cord-string" aria-hidden="true" />
        <button
          ref={knob}
          className="cord-knob"
          aria-label={label}
          aria-pressed={theme === 'dark'}
          title={`${label}: pull the cord`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onCancel}
          onKeyDown={onKey}
        >
          <svg className="lantern" viewBox="0 0 24 36" aria-hidden="true">
            <path className="frame" d="M12 1v3M9 4h6" />
            <path className="cap" d="M6 9l2-4h8l2 4z" />
            <rect className="glass" x="6" y="9" width="12" height="18" rx="3" />
            <path className="flame" d="M12 15c2 2.4 3 4.4 3 6.2a3 3 0 0 1-6 0c0-1.8 1-3.8 3-6.2z" />
            <path className="frame" d="M6 9h12v18H6zM12 9v18" opacity="0.55" />
            <path className="cap" d="M5 27h14l-2 4H7z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
