/**
 * Small animated illustrations, one per flagship project.
 * Pure SVG + CSS (and one SMIL path for the robot); all motion stops under
 * prefers-reduced-motion.
 */

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function CobotArt() {
  // rows of "code"; a scan line passes; each row gets a verdict.
  const rows = [
    { w: 120, ok: true },
    { w: 86, ok: true },
    { w: 140, ok: false },
    { w: 104, ok: true },
    { w: 70, ok: true },
  ]
  return (
    <svg viewBox="0 0 240 120" className="art art-cobot">
      {rows.map((r, i) => (
        <g key={i} transform={`translate(18 ${16 + i * 19})`}>
          <rect width="10" height="8" rx="3" className="art-dim" />
          <rect x="16" width={r.w} height="8" rx="4" className="art-line" />
          <g className={r.ok ? 'verdict ok' : 'verdict no'} style={{ animationDelay: `${0.5 + i * 0.55}s` }}>
            <circle cx="196" cy="4" r="7.5" />
            {r.ok ? <path d="M192.5 4.2l2.4 2.4 4.6-5" /> : <path d="M193 1l6 6M199 1l-6 6" />}
          </g>
        </g>
      ))}
      <rect className="scan" x="10" y="10" width="220" height="14" rx="7" />
    </svg>
  )
}

function EgoNavArt() {
  const path = 'M24 96 C 60 96, 64 40, 104 44 S 150 92, 184 70 S 214 26, 220 24'
  const still = reduced()
  return (
    <svg viewBox="0 0 240 120" className="art art-egonav">
      <rect x="58" y="70" width="34" height="34" rx="8" className="art-block" />
      <rect x="128" y="14" width="30" height="40" rx="8" className="art-block" />
      <rect x="188" y="84" width="38" height="22" rx="8" className="art-block" />
      <path d={path} className="art-path" />
      <circle cx="220" cy="24" r="6" className="art-goal" />
      <circle cx="220" cy="24" r="11" className="art-goal-ring" />
      <g className="robot" transform={still ? 'translate(104 44)' : undefined}>
        <path d="M0 0 L34 -16 A 38 38 0 0 1 34 16 Z" className="fov" />
        <circle r="8" className="robot-body" />
        <circle cx="4" r="2.5" className="robot-eye" />
        {!still && <animateMotion dur="7s" repeatCount="indefinite" rotate="auto" path={path} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />}
      </g>
    </svg>
  )
}

function GpuArt() {
  const gpus = Array.from({ length: 8 }, (_, i) => i)
  return (
    <svg viewBox="0 0 240 120" className="art art-gpu">
      {gpus.map((i) => {
        const x = 18 + (i % 4) * 54
        const y = 14 + Math.floor(i / 4) * 52
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect width="44" height="42" rx="9" className="art-chip" />
            <rect x="7" y="7" width="30" height="28" rx="5" className="art-well" />
            <rect x="7" y="7" width="30" height="28" rx="5" className="load" style={{ animationDelay: `${-i * 0.7}s` }} />
            <circle cx="38" cy="6" r="4" className="pod" style={{ animationDelay: `${-i * 0.7}s` }} />
          </g>
        )
      })}
    </svg>
  )
}

function SlicingArt() {
  const lanes = [
    { y: 26, cls: 'embb', n: 3, dur: 4.2, w: 34, label: 'Video' },
    { y: 60, cls: 'urllc', n: 4, dur: 1.6, w: 10, label: 'Control' },
    { y: 94, cls: 'mmtc', n: 9, dur: 6, w: 5, label: 'IoT' },
  ]
  return (
    <svg viewBox="0 0 240 120" className="art art-5g">
      {lanes.map((l) => (
        <g key={l.cls}>
          <rect x="54" y={l.y - 9} width="176" height="18" rx="9" className="lane" />
          <text x="14" y={l.y + 4} className="lane-label">
            {l.label}
          </text>
          <svg x="54" y={l.y - 9} width="176" height="18" overflow="hidden">
            {Array.from({ length: l.n }, (_, i) => (
              <rect
                key={i}
                x={-l.w}
                y={9 - (l.cls === 'embb' ? 5 : l.cls === 'urllc' ? 4 : 2.5)}
                width={l.w}
                height={l.cls === 'embb' ? 10 : l.cls === 'urllc' ? 8 : 5}
                rx={l.cls === 'mmtc' ? 2.5 : 4}
                className={`pkt ${l.cls}`}
                style={{ animationDuration: `${l.dur}s`, animationDelay: `${(-l.dur * i) / l.n}s` }}
              />
            ))}
          </svg>
        </g>
      ))}
    </svg>
  )
}

export function ProjectArt({ id }: { id: string }) {
  return (
    <span className="art-frame" aria-hidden="true">
      {id === 'cobot' && <CobotArt />}
      {id === 'egonav' && <EgoNavArt />}
      {id === 'gpu' && <GpuArt />}
      {id === '5g' && <SlicingArt />}
    </span>
  )
}
