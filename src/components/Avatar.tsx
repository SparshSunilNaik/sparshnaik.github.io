import { useEffect, useId, useRef, useState } from 'react'

/**
 * Illustrated avatar of Sparsh, in a soft hand-drawn animation style.
 * Eyes follow the pointer, it blinks now and then, and winks when tapped.
 * Colours live in `look` for easy tuning.
 */
const look = {
  line: '#3b2418',
  skin: '#d49c6e',
  skinShade: '#b9804f',
  blush: 'rgba(222, 104, 84, 0.28)',
  hair: '#1a1311',
  hairLight: '#3a2a24',
  brow: '#1d1410',
  iris: '#2b1b13',
  mouth: '#6e2622',
  tongue: '#c9625a',
  shirt: '#ece4c6',
  shirtShade: '#d2c7a0',
  shirtLine: '#9a8c62',
}

export function DrawnAvatar({ size = 132 }: { size?: number }) {
  const root = useRef<HTMLButtonElement>(null)
  const id = `av-${useId().replace(/:/g, '')}`
  const [eye, setEye] = useState({ x: 0, y: 0 })
  const [blink, setBlink] = useState(false)
  const [wink, setWink] = useState(false)

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const r = root.current?.getBoundingClientRect()
      if (!r) return
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height * 0.48)
      const d = Math.hypot(dx, dy) || 1
      const k = Math.min(1, d / 260)
      setEye({ x: (dx / d) * 2.6 * k, y: (dy / d) * 2 * k })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let t: ReturnType<typeof setTimeout>
    const loop = () => {
      t = setTimeout(
        () => {
          setBlink(true)
          setTimeout(() => setBlink(false), 140)
          loop()
        },
        2600 + Math.random() * 3200,
      )
    }
    loop()
    return () => clearTimeout(t)
  }, [])

  const onTap = () => {
    setWink(true)
    setTimeout(() => setWink(false), 420)
  }

  const eyes = [
    { cx: 85, closed: blink, key: 'l' },
    { cx: 115, closed: blink || wink, key: 'r' },
  ]
  const EY = 96

  return (
    <button ref={root} className="avatar" style={{ width: size, height: size }} onClick={onTap} aria-label="Sparsh's avatar — tap to say hi">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <clipPath id={`${id}-c`}>
            <circle cx="100" cy="100" r="100" />
          </clipPath>
          {eyes.map((e) => (
            <clipPath key={e.key} id={`${id}-${e.key}`}>
              <ellipse cx={e.cx} cy={EY} rx="7.6" ry="7.4" />
            </clipPath>
          ))}
        </defs>
        <g clipPath={`url(#${id}-c)`} strokeLinejoin="round" strokeLinecap="round">
          <rect width="200" height="200" fill="var(--avatar-bg)" />

          {/* cream camp-collar shirt */}
          <path d="M26 200c4-30 26-46 74-48 48 2 70 18 74 48z" fill={look.shirt} stroke={look.shirtLine} strokeWidth="1.6" />
          <g fill="none" stroke={look.shirtShade} strokeWidth="1.6">
            <path d="M50 178c3 4 1 8 4 12s1 8 3 10" />
            <path d="M146 176c-2 4 0 8-3 12s-1 8-2 12" />
            <path d="M128 170c2 5 0 9 2 14s0 10 2 16" />
            <path d="M70 172c-2 5 0 9-2 14s0 10-1 14" />
          </g>
          {/* open neck */}
          <path d="M86 150l14 26 14-26z" fill={look.skinShade} />
          {/* collar */}
          <path d="M86 148l-16 14 12 12 18-0.5z" fill={look.shirt} stroke={look.shirtLine} strokeWidth="1.6" />
          <path d="M114 148l16 14-12 12-18-0.5z" fill={look.shirt} stroke={look.shirtLine} strokeWidth="1.6" />
          <path d="M100 176v24" stroke={look.shirtLine} strokeWidth="1.4" />
          <circle cx="104" cy="188" r="1.8" fill={look.shirtLine} />

          {/* neck */}
          <path d="M88 128h24v24c-6 6-18 6-24 0z" fill={look.skin} stroke={look.line} strokeWidth="1.6" />
          <path d="M88 136c8 6 16 6 24 0v-8h-24z" fill={look.skinShade} />

          {/* hair, back layer */}
          <path d="M57 102C50 62 72 34 100 34s50 28 43 68c-2-8-4-14-8-18H65c-4 4-6 10-8 18z" fill={look.hair} />
          {/* ears */}
          {[63, 137].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="100" rx="7" ry="10.5" fill={look.skin} stroke={look.line} strokeWidth="1.6" />
              <path d={x < 100 ? `M${x + 1} 95c-3 2-3 8 0 10` : `M${x - 1} 95c3 2 3 8 0 10`} stroke={look.skinShade} strokeWidth="2" fill="none" />
            </g>
          ))}

          {/* face */}
          <path d="M65 90c0-25 15-39 35-39s35 14 35 39c0 28-14 49-35 51-21-2-35-23-35-51z" fill={look.skin} stroke={look.line} strokeWidth="1.8" />
          {/* cel shadow under the fringe and along the jaw */}
          <path d="M66 82c6-8 18-12 34-12s28 4 34 12c-8-4-20-6-34-6s-26 2-34 6z" fill={look.skinShade} opacity="0.7" />
          <path d="M70 116c4 14 14 22 30 24-12-4-22-12-30-24z" fill={look.skinShade} opacity="0.55" />

          {/* hair, plain fringe swept slightly to one side */}
          <path d="M62 94c-4-28 12-48 38-48s42 18 38 46c-3-12-9-21-18-26-4 3-10 5-16 5-14 0-26-2-34 1-4 6-7 13-8 22z" fill={look.hair} />
          <path d="M82 42c12-4 26-3 36 2" fill="none" stroke={look.hairLight} strokeWidth="3" />
          {/* cheeks */}
          <ellipse cx="76" cy="111" rx="7" ry="4" fill={look.blush} />
          <ellipse cx="124" cy="111" rx="7" ry="4" fill={look.blush} />

          {/* brows, thick and lifted */}
          <path d="M74 84c5-5 14-6 21-3-1 2-2 3-3 3-6-2-12-1-17 3z" fill={look.brow} stroke={look.brow} strokeWidth="2.4" />
          <path d="M126 84c-5-5-14-6-21-3 1 2 2 3 3 3 6-2 12-1 17 3z" fill={look.brow} stroke={look.brow} strokeWidth="2.4" />

          {/* eyes */}
          {eyes.map(({ cx, closed, key }) => (
            <g key={key} style={{ transformOrigin: `${cx}px ${EY}px`, transform: `scaleY(${closed ? 0.08 : 1})`, transition: 'transform 90ms' }}>
              <ellipse cx={cx} cy={EY} rx="7.6" ry="7.4" fill="#fbf6ee" />
              <g clipPath={`url(#${id}-${key})`}>
                <circle cx={cx + eye.x} cy={EY + 0.6 + eye.y} r="5.4" fill={look.iris} />
                <circle cx={cx + eye.x + 1.8} cy={EY - 1.4 + eye.y} r="1.9" fill="#fff" />
                <circle cx={cx + eye.x - 1.6} cy={EY + 2.6 + eye.y} r="0.9" fill="#fff" opacity="0.8" />
              </g>
              <path d={`M${cx - 9} ${EY - 1}C${cx - 6} ${EY - 9} ${cx + 6} ${EY - 9} ${cx + 9} ${EY - 2}`} stroke={look.line} strokeWidth="2.6" fill="none" />
            </g>
          ))}

          {/* nose */}
          <path d="M101 98c1 5 3 9 2 12-2 1-4 1-6 0" stroke={look.line} strokeWidth="1.6" fill="none" opacity="0.75" />

          {/* open, happy smile */}
          {wink ? (
            <path d="M86 120c6 9 22 9 28 0" stroke={look.line} strokeWidth="2.4" fill="none" />
          ) : (
            <g>
              <path d="M86 119c4 12 24 12 28 0-9 2-19 2-28 0z" fill={look.mouth} stroke={look.line} strokeWidth="1.8" />
              <path d="M88 119.6c8 1.6 16 1.6 24 0l-1 3c-7 1.2-15 1.2-22 0z" fill="#fff" />
              <path d="M94 127c4-2 8-2 12 0-3 2.4-9 2.4-12 0z" fill={look.tongue} />
            </g>
          )}
        </g>
      </svg>
    </button>
  )
}

/** The Ghibli-style portrait, shown in place of the drawn avatar. */
export function Avatar({ size = 132 }: { size?: number }) {
  return (
    <span className="avatar avatar-img" style={{ width: size, height: size }}>
      <img src={`${import.meta.env.BASE_URL}img/avatar.jpg`} alt="Sparsh, drawn in a hand-painted animation style" width={size} height={size} />
    </span>
  )
}
